import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import { getCurrentAdmin } from "@/lib/auth";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { getAllOrders } from "@/lib/catalog";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const pool = getPool();

    const [[orderStats]] = await pool.query<RowDataPacket[]>(`
      SELECT
        COUNT(*) AS total_orders,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS new_orders,
        SUM(CASE WHEN status IN ('confirmed', 'preparing') THEN 1 ELSE 0 END) AS active_orders,
        SUM(CASE WHEN status != 'cancelled' THEN total ELSE 0 END) AS total_revenue,
        SUM(CASE WHEN payment_status = 'unpaid' AND status != 'cancelled' THEN total ELSE 0 END) AS unpaid_revenue
      FROM orders
    `);

    const [[productStats]] = await pool.query<RowDataPacket[]>(`
      SELECT
        COUNT(*) AS total_products,
        SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) AS active_products,
        SUM(CASE WHEN stock_qty <= 10 AND is_active = 1 THEN 1 ELSE 0 END) AS low_stock_products
      FROM products
    `);

    const recentOrders = (await getAllOrders()).slice(0, 6);

    return NextResponse.json({
      stats: {
        total_orders: Number(orderStats?.total_orders || 0),
        new_orders: Number(orderStats?.new_orders || 0),
        active_orders: Number(orderStats?.active_orders || 0),
        total_revenue: Number(orderStats?.total_revenue || 0),
        unpaid_revenue: Number(orderStats?.unpaid_revenue || 0),
        total_products: Number(productStats?.total_products || 0),
        active_products: Number(productStats?.active_products || 0),
        low_stock_products: Number(productStats?.low_stock_products || 0),
      },
      recentOrders,
    });
  } catch (err) {
    console.error("GET /api/admin/dashboard error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa načítať prehľad." },
      { status: 500 }
    );
  }
}
