import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getCoupons } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const coupons = await getCoupons();
  return NextResponse.json({ coupons });
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();
    if (!code) {
      return NextResponse.json({ error: "Zadajte kód kupónu." }, { status: 400 });
    }
    const pool = getPool();
    await pool.execute(
      `INSERT INTO coupons (code, description, discount_type, discount_value, min_order_amount, max_uses, expires_at, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        code,
        String(body.description || "").trim() || null,
        body.discount_type === "fixed" ? "fixed" : "percent",
        Number(body.discount_value || 0),
        Number(body.min_order_amount || 0),
        body.max_uses !== "" && body.max_uses != null ? Number(body.max_uses) : null,
        body.expires_at ? new Date(body.expires_at) : null,
        body.is_active === false ? 0 : 1,
      ]
    );
    const coupons = await getCoupons();
    return NextResponse.json({ coupons }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/coupons error:", err);
    return NextResponse.json(
      { error: "Kupón sa nepodarilo vytvoriť (kód už možno existuje)." },
      { status: 500 }
    );
  }
}
