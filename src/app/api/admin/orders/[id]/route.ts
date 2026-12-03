import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getOrderById } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";

const VALID_STATUSES = new Set([
  "new",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
  "cancelled",
]);
const VALID_PAYMENT_STATUSES = new Set(["unpaid", "paid", "refunded"]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const { id } = await context.params;
  const order = await getOrderById(Number(id));
  if (!order) {
    return NextResponse.json({ error: "Objednávka nebola nájdená." }, { status: 404 });
  }
  return NextResponse.json({ order });
}

export async function PATCH(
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
    const orderId = Number(id);
    const existing = await getOrderById(orderId);
    if (!existing) {
      return NextResponse.json({ error: "Objednávka nebola nájdená." }, { status: 404 });
    }

    const body = await request.json();
    const status =
      body.status && VALID_STATUSES.has(String(body.status))
        ? String(body.status)
        : existing.status;
    const paymentStatus =
      body.payment_status && VALID_PAYMENT_STATUSES.has(String(body.payment_status))
        ? String(body.payment_status)
        : existing.payment_status;
    const adminNote =
      body.admin_note !== undefined
        ? String(body.admin_note || "").trim() || null
        : existing.admin_note;

    const pool = getPool();
    await pool.execute(
      `UPDATE orders SET status = ?, payment_status = ?, admin_note = ? WHERE id = ?`,
      [status, paymentStatus, adminNote, orderId]
    );

    const updated = await getOrderById(orderId);
    return NextResponse.json({ order: updated });
  } catch (err) {
    console.error("PATCH /api/admin/orders/[id] error:", err);
    return NextResponse.json(
      { error: "Objednávku sa nepodarilo aktualizovať." },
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
  await pool.execute(`DELETE FROM orders WHERE id = ?`, [Number(id)]);
  return NextResponse.json({ ok: true });
}
