import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { ensureDatabaseReady, getPool, getStoreSettings } from "@/lib/db";

const ALLOWED_KEYS = new Set([
  "min_order_amount",
  "free_shipping_threshold",
  "gift_wrapping_enabled",
  "gift_wrapping_price",
  "gift_wrapping_label",
  "vat_rate",
  "bank_iban",
  "bank_bic",
  "bank_recipient",
  "heat_notice_enabled",
  "heat_notice_text",
  "contact_email",
  "contact_phone",
]);

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const settings = await getStoreSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const pool = getPool();

    for (const [key, val] of Object.entries(body)) {
      if (!ALLOWED_KEYS.has(key)) continue;
      const strVal = typeof val === "boolean" ? (val ? "true" : "false") : String(val ?? "");
      await pool.execute(
        `INSERT INTO store_settings (setting_key, setting_value)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [key, strVal]
      );
    }

    const settings = await getStoreSettings();
    return NextResponse.json({ settings });
  } catch (err) {
    console.error("PUT /api/admin/settings error:", err);
    return NextResponse.json(
      { error: "Nastavenia sa nepodarilo uložiť." },
      { status: 500 }
    );
  }
}
