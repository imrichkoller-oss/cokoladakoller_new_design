import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`withdrawal:${ip}`, 5, 15 * 60 * 1000, true);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Príliš veľa pokusov. Skúste to prosím neskôr." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    await ensureDatabaseReady();
    const body = await request.json();
    const orderNumber = String(body.order_number || "").trim();
    const customerName = String(body.customer_name || "").trim();
    const customerEmail = String(body.customer_email || "").trim().toLowerCase();
    const reason = String(body.reason || "").trim();

    if (!orderNumber || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Prosím vyplňte meno, e-mail a číslo objednávky." },
        { status: 400 }
      );
    }

    const pool = getPool();
    const [orders] = await pool.query<RowDataPacket[]>(
      `SELECT id, order_number, created_at FROM orders WHERE UPPER(order_number) = UPPER(?) AND LOWER(customer_email) = ? LIMIT 1`,
      [orderNumber, customerEmail]
    );
    if (!orders.length) {
      return NextResponse.json(
        {
          error:
            "Objednávku s týmto číslom a e-mailovou adresou sme nenašli. Skontrolujte prosím zadané údaje.",
        },
        { status: 404 }
      );
    }

    await pool.execute(
      `INSERT INTO withdrawal_requests (order_number, customer_name, customer_email, reason, status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [String(orders[0].order_number), customerName, customerEmail, reason || null]
    );

    return NextResponse.json({
      ok: true,
      message: `Žiadosť o odstúpenie od zmluvy pre objednávku ${orders[0].order_number} bola zaevidovaná. Budeme vás kontaktovať na ${customerEmail}.`,
    });
  } catch (err) {
    console.error("POST /api/withdrawal error:", err);
    return NextResponse.json(
      { error: "Žiadosť sa nepodarilo odoslať." },
      { status: 500 }
    );
  }
}
