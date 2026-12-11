import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`coupon_validate:${ip}`, 15, 10 * 60 * 1000, true);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Príliš veľa pokusov o overenie kupónu. Skúste to o chvíľu." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    await ensureDatabaseReady();
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();
    const subtotal = Number(body.subtotal || 0);

    if (!code) {
      return NextResponse.json({ error: "Zadajte zľavový kód." }, { status: 400 });
    }

    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM coupons WHERE UPPER(code) = ? AND is_active = 1 LIMIT 1`,
      [code]
    );
    if (!rows.length) {
      return NextResponse.json(
        { error: "Zľavový kód neexistuje alebo už nie je aktívny." },
        { status: 404 }
      );
    }

    const c = rows[0];
    if (c.expires_at && new Date(c.expires_at) < new Date()) {
      return NextResponse.json(
        { error: "Platnosť tohto zľavového kódu už vypršala." },
        { status: 400 }
      );
    }
    if (c.max_uses != null && Number(c.used_count) >= Number(c.max_uses)) {
      return NextResponse.json(
        { error: "Tento zľavový kód už dosiahol limit použití." },
        { status: 400 }
      );
    }
    const minOrder = Number(c.min_order_amount || 0);
    if (subtotal < minOrder) {
      return NextResponse.json(
        {
          error: `Kupón ${c.code} platí pri nákupe od ${minOrder.toFixed(2).replace(".", ",")} €.`,
        },
        { status: 400 }
      );
    }

    const discountValue = Number(c.discount_value);
    const discountAmount =
      c.discount_type === "percent"
        ? Number(((subtotal * discountValue) / 100).toFixed(2))
        : Math.min(subtotal, discountValue);

    return NextResponse.json({
      coupon: {
        code: String(c.code),
        description: c.description ? String(c.description) : null,
        discount_type: c.discount_type,
        discount_value: discountValue,
        discount_amount: discountAmount,
      },
    });
  } catch (err) {
    console.error("POST /api/coupons/validate error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa overiť zľavový kupón." },
      { status: 500 }
    );
  }
}
