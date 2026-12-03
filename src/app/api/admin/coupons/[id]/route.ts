import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getCoupons } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  try {
    await ensureDatabaseReady();
    const { id } = await context.params;
    const body = await request.json();
    const pool = getPool();
    await pool.execute(
      `UPDATE coupons SET
        code = ?, description = ?, discount_type = ?, discount_value = ?,
        min_order_amount = ?, max_uses = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.code || "").trim().toUpperCase(),
        String(body.description || "").trim() || null,
        body.discount_type === "fixed" ? "fixed" : "percent",
        Number(body.discount_value || 0),
        Number(body.min_order_amount || 0),
        body.max_uses !== "" && body.max_uses != null ? Number(body.max_uses) : null,
        body.is_active ? 1 : 0,
        Number(id),
      ]
    );
    const coupons = await getCoupons();
    return NextResponse.json({ coupons });
  } catch (err) {
    console.error("PUT /api/admin/coupons/[id] error:", err);
    return NextResponse.json(
      { error: "Kupón sa nepodarilo upraviť." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  await ensureDatabaseReady();
  const { id } = await context.params;
  const pool = getPool();
  await pool.execute(`DELETE FROM coupons WHERE id = ?`, [Number(id)]);
  const coupons = await getCoupons();
  return NextResponse.json({ coupons });
}
