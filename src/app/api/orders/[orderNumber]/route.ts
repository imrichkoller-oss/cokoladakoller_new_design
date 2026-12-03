import { NextRequest, NextResponse } from "next/server";
import { getOrderByNumber } from "@/lib/catalog";
import { getStoreSettings } from "@/lib/db";
import { generateSepaPaymentQrDataUrl } from "@/lib/payment-qr";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await context.params;
    const order = await getOrderByNumber(orderNumber);
    if (!order) {
      return NextResponse.json({ error: "Objednávka nebola nájdená." }, { status: 404 });
    }
    const settings = await getStoreSettings();
    const qrDataUrl =
      order.payment_method_code === "bank-transfer"
        ? await generateSepaPaymentQrDataUrl({
            iban: settings.bank_iban,
            bic: settings.bank_bic,
            recipientName: settings.bank_recipient,
            amount: order.total,
            variableSymbol: order.variable_symbol,
            orderNumber: order.order_number,
          })
        : null;

    return NextResponse.json({
      order,
      bank: {
        iban: settings.bank_iban,
        bic: settings.bank_bic,
        recipient: settings.bank_recipient,
      },
      qrDataUrl,
    });
  } catch (err) {
    console.error("GET /api/orders/[orderNumber] error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa načítať detail objednávky." },
      { status: 500 }
    );
  }
}
