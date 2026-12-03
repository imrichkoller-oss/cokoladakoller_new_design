import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool, getStoreSettings } from "@/lib/db";
import { generateSepaPaymentQrDataUrl } from "@/lib/payment-qr";

export async function POST(request: NextRequest) {
  await ensureDatabaseReady();
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    const body = await request.json();
    const itemsInput: Array<{ productId: number; quantity: number }> = Array.isArray(
      body.items
    )
      ? body.items
      : [];

    if (!itemsInput.length) {
      return NextResponse.json({ error: "Váš košík je prázdny." }, { status: 400 });
    }

    const customerName = String(body.customer_name || "").trim();
    const customerEmail = String(body.customer_email || "").trim();
    const customerPhone = String(body.customer_phone || "").trim();
    const shippingMethodId = Number(body.shipping_method_id);
    const paymentMethodId = Number(body.payment_method_id);

    if (!customerName || !customerEmail || !customerPhone) {
      return NextResponse.json(
        { error: "Prosím vyplňte meno, e-mail a telefónne číslo." },
        { status: 400 }
      );
    }

    const settings = await getStoreSettings();

    await conn.beginTransaction();

    // Verify products from MariaDB
    const productIds = [...new Set(itemsInput.map((i) => Number(i.productId)))];
    const [prodRows] = await conn.query<RowDataPacket[]>(
      `SELECT id, sku, name, price, image_url, stock_qty, in_stock, is_active
       FROM products WHERE id IN (${productIds.map(() => "?").join(",")})`,
      productIds
    );
    const prodMap = new Map<number, RowDataPacket>();
    for (const r of prodRows) prodMap.set(Number(r.id), r);

    let subtotal = 0;
    const verifiedItems: Array<{
      productId: number;
      sku: string;
      name: string;
      image: string | null;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }> = [];

    for (const item of itemsInput) {
      const qty = Math.max(1, Math.floor(Number(item.quantity || 1)));
      const p = prodMap.get(Number(item.productId));
      if (!p || !p.is_active || !p.in_stock) {
        await conn.rollback();
        return NextResponse.json(
          { error: `Produkt v košíku momentálne nie je dostupný.` },
          { status: 400 }
        );
      }
      const unitPrice = Number(p.price);
      const lineTotal = Number((unitPrice * qty).toFixed(2));
      subtotal = Number((subtotal + lineTotal).toFixed(2));
      verifiedItems.push({
        productId: Number(p.id),
        sku: String(p.sku || ""),
        name: String(p.name),
        image: p.image_url ? String(p.image_url) : null,
        unitPrice,
        quantity: qty,
        lineTotal,
      });
    }

    if (subtotal < settings.min_order_amount) {
      await conn.rollback();
      return NextResponse.json(
        {
          error: `Minimálna hodnota objednávky je ${settings.min_order_amount
            .toFixed(2)
            .replace(".", ",")} €.`,
        },
        { status: 400 }
      );
    }

    // Verify shipping method
    const [shipRows] = await conn.query<RowDataPacket[]>(
      `SELECT * FROM shipping_methods WHERE id = ? AND is_active = 1 LIMIT 1`,
      [shippingMethodId]
    );
    if (!shipRows.length) {
      await conn.rollback();
      return NextResponse.json(
        { error: "Zvolený spôsob dopravy nie je dostupný." },
        { status: 400 }
      );
    }
    const ship = shipRows[0];
    const isPickup = Boolean(ship.is_pickup);
    const shippingStreet = isPickup
      ? "Školská 125/3 (Osobný odber)"
      : String(body.shipping_street || "").trim();
    const shippingCity = isPickup
      ? "Malinovo"
      : String(body.shipping_city || "").trim();
    const shippingZip = isPickup
      ? "900 45"
      : String(body.shipping_zip || "").trim();

    if (!isPickup && (!shippingStreet || !shippingCity || !shippingZip)) {
      await conn.rollback();
      return NextResponse.json(
        { error: "Prosím vyplňte doručovaciu adresu (ulica, mesto, PSČ)." },
        { status: 400 }
      );
    }

    // Verify payment method
    const [payRows] = await conn.query<RowDataPacket[]>(
      `SELECT * FROM payment_methods WHERE id = ? AND is_active = 1 LIMIT 1`,
      [paymentMethodId]
    );
    if (!payRows.length) {
      await conn.rollback();
      return NextResponse.json(
        { error: "Zvolený spôsob platby nie je dostupný." },
        { status: 400 }
      );
    }
    const pay = payRows[0];

    // Coupon calculation
    let couponCode: string | null = null;
    let discountAmount = 0;
    const requestedCoupon = String(body.coupon_code || "").trim().toUpperCase();
    if (requestedCoupon) {
      const [cRows] = await conn.query<RowDataPacket[]>(
        `SELECT * FROM coupons WHERE UPPER(code) = ? AND is_active = 1 LIMIT 1`,
        [requestedCoupon]
      );
      if (cRows.length) {
        const c = cRows[0];
        const validExpiry = !c.expires_at || new Date(c.expires_at) >= new Date();
        const validUses = c.max_uses == null || Number(c.used_count) < Number(c.max_uses);
        const validMin = subtotal >= Number(c.min_order_amount || 0);
        if (validExpiry && validUses && validMin) {
          couponCode = String(c.code);
          discountAmount =
            c.discount_type === "percent"
              ? Number(((subtotal * Number(c.discount_value)) / 100).toFixed(2))
              : Math.min(subtotal, Number(c.discount_value));
          await conn.execute(
            `UPDATE coupons SET used_count = used_count + 1 WHERE id = ?`,
            [c.id]
          );
        }
      }
    }

    // Gift wrapping
    const giftWrapping = Boolean(body.gift_wrapping) && settings.gift_wrapping_enabled;
    const giftWrappingFee = giftWrapping ? settings.gift_wrapping_price : 0;
    const giftNote = giftWrapping ? String(body.gift_note || "").trim() || null : null;

    // Shipping price (free above threshold)
    const freeAbove = ship.free_above != null ? Number(ship.free_above) : null;
    const shippingPrice =
      freeAbove != null && subtotal >= freeAbove ? 0 : Number(ship.price);
    const paymentFee = Number(pay.fee || 0);

    const total = Number(
      Math.max(
        0,
        subtotal - discountAmount + shippingPrice + paymentFee + giftWrappingFee
      ).toFixed(2)
    );
    const vatRate = settings.vat_rate || 23;
    const vatAmount = Number((total - total / (1 + vatRate / 100)).toFixed(2));

    // Generate sequential order number CK-YYYY-XXXX
    const year = new Date().getFullYear();
    const [countRows] = await conn.query<RowDataPacket[]>(
      `SELECT COUNT(*) AS cnt FROM orders WHERE YEAR(created_at) = ?`,
      [year]
    );
    const nextSeq = Number(countRows[0]?.cnt || 0) + 1;
    const seqPadded = String(nextSeq).padStart(4, "0");
    const orderNumber = `CK-${year}-${seqPadded}`;
    const variableSymbol = `${year}${seqPadded}`;

    const [insertRes] = await conn.execute<ResultSetHeader>(
      `INSERT INTO orders (
        order_number, variable_symbol, status, payment_status,
        customer_name, customer_email, customer_phone,
        company_name, company_ico, company_dic, company_ic_dph,
        shipping_street, shipping_city, shipping_zip, shipping_country,
        shipping_method_id, shipping_method_name, shipping_price,
        payment_method_id, payment_method_code, payment_method_name, payment_fee,
        gift_wrapping, gift_wrapping_fee, gift_note,
        coupon_code, discount_amount, subtotal, vat_rate, vat_amount, total,
        customer_note
      ) VALUES (?, ?, 'new', 'unpaid', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        variableSymbol,
        customerName,
        customerEmail,
        customerPhone,
        String(body.company_name || "").trim() || null,
        String(body.company_ico || "").trim() || null,
        String(body.company_dic || "").trim() || null,
        String(body.company_ic_dph || "").trim() || null,
        shippingStreet,
        shippingCity,
        shippingZip,
        String(body.shipping_country || "Slovenská republika").trim(),
        Number(ship.id),
        String(ship.name),
        shippingPrice,
        Number(pay.id),
        String(pay.code),
        String(pay.name),
        paymentFee,
        giftWrapping ? 1 : 0,
        giftWrappingFee,
        giftNote,
        couponCode,
        discountAmount,
        subtotal,
        vatRate,
        vatAmount,
        total,
        String(body.customer_note || "").trim() || null,
      ]
    );

    const orderId = insertRes.insertId;
    for (const item of verifiedItems) {
      await conn.execute(
        `INSERT INTO order_items (order_id, product_id, product_sku, product_name, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.productId,
          item.sku,
          item.name,
          item.image,
          item.unitPrice,
          item.quantity,
          item.lineTotal,
        ]
      );
      await conn.execute(
        `UPDATE products SET stock_qty = GREATEST(0, stock_qty - ?) WHERE id = ?`,
        [item.quantity, item.productId]
      );
    }

    await conn.commit();

    const qrDataUrl =
      String(pay.code) === "bank-transfer"
        ? await generateSepaPaymentQrDataUrl({
            iban: settings.bank_iban,
            bic: settings.bank_bic,
            recipientName: settings.bank_recipient,
            amount: total,
            variableSymbol,
            orderNumber,
          })
        : null;

    return NextResponse.json(
      {
        order: {
          id: orderId,
          order_number: orderNumber,
          variable_symbol: variableSymbol,
          total,
          payment_method_code: String(pay.code),
          qr_data_url: qrDataUrl,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    await conn.rollback();
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "Objednávku sa nepodarilo vytvoriť. Skúste to prosím znova." },
      { status: 500 }
    );
  } finally {
    conn.release();
  }
}
