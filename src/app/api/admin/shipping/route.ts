import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getCurrentAdmin } from "@/lib/auth";
import { getShippingMethods } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { slugifySk } from "@/lib/format";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const shippingMethods = await getShippingMethods(true);
  return NextResponse.json({ shippingMethods });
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
      return NextResponse.json({ error: "Zadajte názov dopravy." }, { status: 400 });
    }
    const code = slugifySk(body.code || name) || `doprava-${Date.now()}`;
    const pool = getPool();
    const [res] = await pool.execute<ResultSetHeader>(
      `INSERT INTO shipping_methods (code, name, description, price, free_above, estimated_days, is_pickup, is_active, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        code,
        name,
        String(body.description || "").trim() || null,
        Number(body.price || 0),
        body.free_above !== "" && body.free_above != null ? Number(body.free_above) : null,
        String(body.estimated_days || "2–5 pracovných dní").trim(),
        body.is_pickup ? 1 : 0,
        body.is_active === false ? 0 : 1,
        Number(body.sort_order ?? 10),
      ]
    );
    const shippingMethods = await getShippingMethods(true);
    return NextResponse.json(
      { id: res.insertId, shippingMethods },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/admin/shipping error:", err);
    return NextResponse.json(
      { error: "Spôsob dopravy sa nepodarilo pridať." },
      { status: 500 }
    );
  }
}
