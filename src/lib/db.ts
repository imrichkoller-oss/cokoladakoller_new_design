import mysql, { Pool, PoolOptions, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { REFRESHED_PRODUCT_IMAGES, SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog-seed";
import type { StoreSettings } from "./types";

declare global {
  // eslint-disable-next-line no-var
  var __kollerMysqlPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __kollerDbReadyPromise: Promise<void> | undefined;
}

function getConnectionConfig(): PoolOptions {
  if (process.env.DATABASE_URL) {
    const parsed = new URL(process.env.DATABASE_URL);
    return {
      host: parsed.hostname,
      port: Number(parsed.port || 3306),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ""),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
      multipleStatements: true,
    };
  }

  return {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "koller",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "cokoladakoller",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
    multipleStatements: true,
  };
}

export function getPool(): Pool {
  if (!global.__kollerMysqlPool) {
    global.__kollerMysqlPool = mysql.createPool(getConnectionConfig());
  }
  return global.__kollerMysqlPool;
}

export async function ensureDatabaseReady(): Promise<void> {
  if (!global.__kollerDbReadyPromise) {
    global.__kollerDbReadyPromise = initializeAndSeed().catch((err) => {
      global.__kollerDbReadyPromise = undefined;
      throw err;
    });
  }
  return global.__kollerDbReadyPromise;
}

async function initializeAndSeed(): Promise<void> {
  const pool = getPool();

  // 1. Run MariaDB/MySQL schema idempotently
  const schemaPath = path.join(process.cwd(), "db", "schema.sql");
  if (fs.existsSync(schemaPath)) {
    const schemaSql = fs.readFileSync(schemaPath, "utf8");
    await pool.query(schemaSql);
  }

  // 2. Seed categories if empty
  const [catCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM categories"
  );
  if (Number(catCountRows[0]?.cnt || 0) === 0) {
    for (const cat of SEED_CATEGORIES) {
      await pool.execute(
        `INSERT INTO categories (slug, name, subtitle, description, accent_color, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [cat.slug, cat.name, cat.subtitle, cat.description, cat.accent_color, cat.sort_order]
      );
    }
  }

  // 3. Seed all 30 products from cokoladakoller.sk if empty
  const [prodCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM products"
  );
  if (Number(prodCountRows[0]?.cnt || 0) === 0) {
    const [cats] = await pool.query<RowDataPacket[]>("SELECT id, slug FROM categories");
    const catMap = new Map<string, number>();
    for (const c of cats) {
      catMap.set(String(c.slug), Number(c.id));
    }

    for (const p of SEED_PRODUCTS) {
      const categoryId = catMap.get(p.category_slug) ?? cats[0]?.id;
      await pool.execute(
        `INSERT INTO products (
          sku, slug, name, short_description, description, ingredients,
          cocoa_percentage, weight_grams, price, category_id, image_url,
          gallery_json, stock_qty, in_stock, is_featured, is_gift_box, is_active, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 50, ?, ?, ?, 1, ?)`,
        [
          p.sku,
          p.slug,
          p.name,
          p.short_description,
          p.description,
          p.ingredients,
          p.cocoa_percentage,
          p.weight_grams,
          p.price,
          categoryId,
          p.image_url,
          JSON.stringify(p.gallery),
          p.in_stock ? 1 : 0,
          p.is_featured ? 1 : 0,
          p.is_gift_box ? 1 : 0,
          p.sort_order,
        ]
      );
    }
  }

  // 4. Seed shipping methods from cokoladakoller.sk VOP
  const [shipCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM shipping_methods"
  );
  if (Number(shipCountRows[0]?.cnt || 0) === 0) {
    const defaultShipping = [
      {
        code: "osobny-odber",
        name: "Osobný odber — Malinovo",
        description:
          "Vyzdvihnutie priamo v našej čokoládovni na adrese Školská 125/3, 900 45 Malinovo. Po pripravení objednávky vás budeme kontaktovať.",
        price: 0.0,
        free_above: null,
        estimated_days: "Po potvrdení e-mailom / telefonicky",
        is_pickup: 1,
        sort_order: 1,
      },
      {
        code: "balik-na-postu",
        name: "Slovenská pošta — Balík na poštu",
        description:
          "Doručenie na vami zvolenú pobočku Slovenskej pošty s dôkladným ochranným balením čokolád.",
        price: 3.9,
        free_above: 45.0,
        estimated_days: "2–5 pracovných dní",
        is_pickup: 0,
        sort_order: 2,
      },
      {
        code: "balik-na-adresu",
        name: "Kuriér — Balík na adresu",
        description:
          "Pohodlné doručenie priamo k vašim dverám po celom Slovensku. Pri objednávke nad 45 € doprava zdarma.",
        price: 5.5,
        free_above: 45.0,
        estimated_days: "2–4 pracovné dni",
        is_pickup: 0,
        sort_order: 3,
      },
    ];
    for (const s of defaultShipping) {
      await pool.execute(
        `INSERT INTO shipping_methods (code, name, description, price, free_above, estimated_days, is_pickup, is_active, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`,
        [s.code, s.name, s.description, s.price, s.free_above, s.estimated_days, s.is_pickup, s.sort_order]
      );
    }
  }

  // 5. Seed payment methods from cokoladakoller.sk VOP
  const [payCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM payment_methods"
  );
  if (Number(payCountRows[0]?.cnt || 0) === 0) {
    const defaultPayments = [
      {
        code: "bank-transfer",
        name: "Bankový prevod / QR platba",
        description: "Bez poplatku. Okamžite po objednávke získate IBAN, variabilný symbol a QR kód pre mobilnú banku.",
        instructions:
          "Úhradu prosím vykonajte na účet Čokoláda Koller, s.r.o. (IBAN SK2411000000002943006650) s variabilným symbolom vašej objednávky.",
        fee: 0.0,
        only_pickup: 0,
        exclude_pickup: 0,
        sort_order: 1,
      },
      {
        code: "cod",
        name: "Dobierka pri prevzatí",
        description: "Platba v hotovosti alebo kartou kuriérovi / na pošte pri doručení zásielky.",
        instructions: "Sumu uhradíte priamo kuriérovi alebo na pobočke pošty pri preberaní balíka.",
        fee: 1.5,
        only_pickup: 0,
        exclude_pickup: 1,
        sort_order: 2,
      },
      {
        code: "cash-pickup",
        name: "Hotovosť pri osobnom odbere",
        description: "Platba v hotovosti priamo v našej prevádzke v Malinove pri vyzdvihnutí čokolád.",
        instructions: "Platba prebehne v hotovosti pri osobnom prevzatí na adrese Školská 125/3, Malinovo.",
        fee: 0.0,
        only_pickup: 1,
        exclude_pickup: 0,
        sort_order: 3,
      },
    ];
    for (const p of defaultPayments) {
      await pool.execute(
        `INSERT INTO payment_methods (code, name, description, instructions, fee, only_pickup, exclude_pickup, is_active, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`,
        [p.code, p.name, p.description, p.instructions, p.fee, p.only_pickup, p.exclude_pickup, p.sort_order]
      );
    }
  }

  // 6. Seed coupons
  const [couponCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM coupons"
  );
  if (Number(couponCountRows[0]?.cnt || 0) === 0) {
    await pool.execute(
      `INSERT INTO coupons (code, description, discount_type, discount_value, min_order_amount, max_uses, is_active)
       VALUES
         ('KOLLER10', 'Uvítacia zľava 10 % na ručne vyrábané čokolády', 'percent', 10.00, 20.00, 500, 1),
         ('SLADKYDARCEK', 'Zľava 3 € pri nákupe nad 30 €', 'fixed', 3.00, 30.00, 200, 1)`
    );
  }

  // 7. Seed store settings
  const defaultSettings: Record<string, string> = {
    min_order_amount: "15.00",
    free_shipping_threshold: "45.00",
    gift_wrapping_enabled: "true",
    gift_wrapping_price: "3.50",
    gift_wrapping_label: "Luxusné darčekové balenie so zlatou stuhou a ručne písaným venovaním",
    vat_rate: "23",
    bank_iban: "SK2411000000002943006650",
    bank_bic: "TATRSKBX",
    bank_recipient: "Čokoláda Koller, s.r.o.",
    heat_notice_enabled: "true",
    heat_notice_text:
      "Ručne temperovaná čokoláda je citlivá na vysoké teploty — v teplých dňoch prispôsobujeme termín odoslania počasiu, aby k vám dorazila v dokonalej kondícii.",
    contact_email: "obchod@cokoladakoller.sk",
    contact_phone: "+421 903 717 205",
  };
  for (const [k, v] of Object.entries(defaultSettings)) {
    await pool.execute(
      `INSERT IGNORE INTO store_settings (setting_key, setting_value) VALUES (?, ?)`,
      [k, v]
    );
  }

  // 8. Seed initial admin user (never use a hardcoded public password)
  const [adminCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM admin_users"
  );
  if (Number(adminCountRows[0]?.cnt || 0) === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@cokoladakoller.sk").trim();
    let password = (process.env.ADMIN_PASSWORD || "").trim();
    if (!password) {
      password = crypto.randomBytes(15).toString("base64url");
      console.warn(
        `[SECURITY] ADMIN_PASSWORD nebol nastavený v .env! Vygenerované jednorazové heslo pre ${email}: ${password} — okamžite ho zmeňte v administrácii.`
      );
    }
    const hash = await bcrypt.hash(password, 12);
    await pool.execute(
      `INSERT INTO admin_users (email, name, password_hash, role) VALUES (?, 'Imrich Koller — Administrátor', ?, 'admin')`,
      [email, hash]
    );
  }

  // 9. Seed 2 realistic sample orders so the Admin panel has rich immediate data
  const [orderCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM orders"
  );
  if (Number(orderCountRows[0]?.cnt || 0) === 0) {
    const [sampleProds] = await pool.query<RowDataPacket[]>(
      "SELECT id, sku, name, price, image_url FROM products WHERE sku IN ('033', '004', '030', '019') LIMIT 4"
    );
    if (sampleProds.length >= 2) {
      const p1 = sampleProds[0];
      const p2 = sampleProds[1];
      const sub1 = Number(p1.price) * 2 + Number(p2.price) * 2;
      const total1 = sub1 + 5.5 + 3.5;
      const vat1 = Number((total1 - total1 / 1.23).toFixed(2));
      const [res1] = await pool.execute<ResultSetHeader>(
        `INSERT INTO orders (
          order_number, variable_symbol, status, payment_status,
          customer_name, customer_email, customer_phone,
          shipping_street, shipping_city, shipping_zip, shipping_country,
          shipping_method_name, shipping_price,
          payment_method_code, payment_method_name, payment_fee,
          gift_wrapping, gift_wrapping_fee, gift_note,
          subtotal, vat_rate, vat_amount, total, customer_note
        ) VALUES (
          'CK-2026-0001', '20260001', 'confirmed', 'paid',
          'Zuzana Kováčová', 'zuzana.kovacova@example.sk', '+421 905 412 889',
          'Hviezdoslavovo námestie 18', 'Bratislava', '811 02', 'Slovenská republika',
          'Kuriér — Balík na adresu', 5.50,
          'bank-transfer', 'Bankový prevod / QR platba', 0.00,
          1, 3.50, 'Krásne narodeniny, mami!',
          ?, 23.00, ?, ?, 'Prosím doručiť dopoludnia.'
        )`,
        [sub1, vat1, total1]
      );
      await pool.execute(
        `INSERT INTO order_items (order_id, product_id, product_sku, product_name, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, 2, ?), (?, ?, ?, ?, ?, ?, 2, ?)`,
        [
          res1.insertId, p1.id, p1.sku, p1.name, p1.image_url, p1.price, Number(p1.price) * 2,
          res1.insertId, p2.id, p2.sku, p2.name, p2.image_url, p2.price, Number(p2.price) * 2,
        ]
      );

      const p3 = sampleProds[2] || p1;
      const sub2 = Number(p3.price) * 4;
      const total2 = sub2;
      const vat2 = Number((total2 - total2 / 1.23).toFixed(2));
      const [res2] = await pool.execute<ResultSetHeader>(
        `INSERT INTO orders (
          order_number, variable_symbol, status, payment_status,
          customer_name, customer_email, customer_phone,
          company_name, company_ico,
          shipping_street, shipping_city, shipping_zip, shipping_country,
          shipping_method_name, shipping_price,
          payment_method_code, payment_method_name, payment_fee,
          gift_wrapping, gift_wrapping_fee,
          subtotal, vat_rate, vat_amount, total, customer_note
        ) VALUES (
          'CK-2026-0002', '20260002', 'new', 'unpaid',
          'Martin Horváth', 'martin.horvath@example.sk', '+421 911 234 567',
          'Ateliér Horváth, s.r.o.', '51234567',
          'Školská 125/3', 'Malinovo', '900 45', 'Slovenská republika',
          'Osobný odber — Malinovo', 0.00,
          'cash-pickup', 'Hotovosť pri osobnom odbere', 0.00,
          0, 0.00,
          ?, 23.00, ?, ?, 'Vyzdvihnem vo štvrtok poobede.'
        )`,
        [sub2, vat2, total2]
      );
      await pool.execute(
        `INSERT INTO order_items (order_id, product_id, product_sku, product_name, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, 4, ?)`,
        [res2.insertId, p3.id, p3.sku, p3.name, p3.image_url, p3.price, sub2]
      );
    }
  }

  // 10. Idempotent migration: upgrade non-boxed 100g bar photos to refreshed editorial photography
  const [migRows] = await pool.query<RowDataPacket[]>(
    `SELECT setting_value FROM store_settings WHERE setting_key = 'media_refresh_v3' LIMIT 1`
  );
  if (!migRows.length) {
    for (const [slug, newUrl] of Object.entries(REFRESHED_PRODUCT_IMAGES)) {
      const [pRows] = await pool.query<RowDataPacket[]>(
        `SELECT id, image_url, gallery_json FROM products WHERE slug = ? LIMIT 1`,
        [slug]
      );
      if (!pRows.length) continue;
      const row = pRows[0];
      const currentImg = String(row.image_url || "");
      // Only auto-upgrade original WordPress URLs (never overwrite custom admin uploads)
      if (!currentImg.startsWith("/uploads/")) {
        let gallery: string[] = [];
        try {
          const parsed = JSON.parse(String(row.gallery_json || "[]"));
          if (Array.isArray(parsed)) gallery = parsed.filter(Boolean);
        } catch {
          gallery = [];
        }
        const nextGallery = [newUrl, ...gallery.filter((u) => u !== newUrl)];
        if (currentImg && !nextGallery.includes(currentImg)) nextGallery.push(currentImg);
        await pool.execute(
          `UPDATE products SET image_url = ?, gallery_json = ? WHERE id = ?`,
          [newUrl, JSON.stringify(nextGallery), row.id]
        );
      }
    }
    await pool.execute(
      `INSERT IGNORE INTO store_settings (setting_key, setting_value) VALUES ('media_refresh_v3', 'done')`
    );
  }

  // 11. Security migration: ensure orders.access_token column exists and backfill existing orders
  const [colRows] = await pool.query<RowDataPacket[]>(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'access_token'`
  );
  if (!colRows.length) {
    await pool.query(
      `ALTER TABLE orders ADD COLUMN access_token VARCHAR(64) DEFAULT NULL AFTER variable_symbol`
    );
  }
  const [missingTokenOrders] = await pool.query<RowDataPacket[]>(
    `SELECT id FROM orders WHERE access_token IS NULL OR access_token = ''`
  );
  for (const row of missingTokenOrders) {
    const token = crypto.randomBytes(32).toString("hex");
    await pool.execute(`UPDATE orders SET access_token = ? WHERE id = ?`, [token, row.id]);
  }
}

export async function getStoreSettings(): Promise<StoreSettings> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT setting_key, setting_value FROM store_settings"
  );
  const map = new Map<string, string>();
  for (const r of rows) {
    map.set(String(r.setting_key), String(r.setting_value));
  }
  return {
    min_order_amount: Number(map.get("min_order_amount") ?? "15"),
    free_shipping_threshold: Number(map.get("free_shipping_threshold") ?? "45"),
    gift_wrapping_enabled: (map.get("gift_wrapping_enabled") ?? "true") === "true",
    gift_wrapping_price: Number(map.get("gift_wrapping_price") ?? "3.5"),
    gift_wrapping_label:
      map.get("gift_wrapping_label") ??
      "Luxusné darčekové balenie so zlatou stuhou a venovaním",
    vat_rate: Number(map.get("vat_rate") ?? "23"),
    bank_iban: map.get("bank_iban") ?? "SK2411000000002943006650",
    bank_bic: map.get("bank_bic") ?? "TATRSKBX",
    bank_recipient: map.get("bank_recipient") ?? "Čokoláda Koller, s.r.o.",
    heat_notice_enabled: (map.get("heat_notice_enabled") ?? "true") === "true",
    heat_notice_text:
      map.get("heat_notice_text") ??
      "V teplých dňoch prispôsobujeme odosielanie čokolád počasiu, aby k vám dorazili v dokonalej kondícii.",
    contact_email: map.get("contact_email") ?? "obchod@cokoladakoller.sk",
    contact_phone: map.get("contact_phone") ?? "+421 903 717 205",
  };
}
