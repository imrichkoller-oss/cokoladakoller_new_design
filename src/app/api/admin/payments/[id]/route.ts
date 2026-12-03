import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getPaymentMethods } from "@/lib/catalog";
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
      `UPDATE payment_methods SET
        name = ?, description = ?, instructions = ?, fee = ?,
        only_pickup = ?, exclude_pickup = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.name || "").trim(),
        String(body.description || "").trim() || null,
        String(body.instructions || "").trim() || null,
        Number(body.fee || 0),
        body.only_pickup ? 1 : 0,
        body.exclude_pickup ? 1 : 0,
        body.is_active ? 1 : 0,
        Number(id),
      ]
    );
    const paymentMethods = await getPaymentMethods(true);
    return NextResponse.json({ paymentMethods });
  } catch (err) {
    console.error("PUT /api/admin/payments/[id] error:", err);
    return NextResponse.json(
      { error: "Platobnú metódu sa nepodarilo upraviť." },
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
  await pool.execute(`DELETE FROM payment_methods WHERE id = ?`, [Number(id)]);
  const paymentMethods = await getPaymentMethods(true);
  return NextResponse.json({ paymentMethods });
}
