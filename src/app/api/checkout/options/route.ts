import { NextResponse } from "next/server";
import { getPaymentMethods, getShippingMethods } from "@/lib/catalog";
import { getStoreSettings } from "@/lib/db";

export async function GET() {
  try {
    const [shippingMethods, paymentMethods, settings] = await Promise.all([
      getShippingMethods(false),
      getPaymentMethods(false),
      getStoreSettings(),
    ]);
    return NextResponse.json({ shippingMethods, paymentMethods, settings });
  } catch (err) {
    console.error("GET /api/checkout/options error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa načítať možnosti dopravy a platby." },
      { status: 500 }
    );
  }
}
