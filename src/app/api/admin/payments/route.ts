import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getCurrentAdmin } from "@/lib/auth";
import { getPaymentMethods } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { slugifySk } from "@/lib/format";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const paymentMethods = await getPaymentMethods(true);
  return NextResponse.json({ paymentMethods });
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Zadajte názov platby." }, { status: 400 });
    }
    const code = slugifySk(body.code || name) || `platba-${Date.now()}`;
    const pool = getPool();
    const [res] = await pool.execute<ResultSetHeader>(
      `INSERT INTO payment_methods (code, name, description, instructions, fee, only_pickup, exclude_pickup, is_active, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        code,
        name,
        String(body.description || "").trim() || null,
        String(body.instructions || "").trim() || null,
        Number(body.fee || 0),
        body.only_pickup ? 1 : 0,
        body.exclude_pickup ? 1 : 0,
        body.is_active === false ? 0 : 1,
        Number(body.sort_order ?? 10),
      ]
    );
    const paymentMethods = await getPaymentMethods(true);
    return NextResponse.json({ id: res.insertId, paymentMethods }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/payments error:", err);
    return NextResponse.json(
      { error: "Platobnú metódu sa nepodarilo pridať." },
      { status: 500 }
    );
  }
}
