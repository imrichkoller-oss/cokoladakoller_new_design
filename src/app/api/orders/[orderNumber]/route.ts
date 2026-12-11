import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getOrderByNumber } from "@/lib/catalog";
import { getStoreSettings } from "@/lib/db";
import { generateSepaPaymentQrDataUrl } from "@/lib/payment-qr";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

function safeTokenEqual(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await context.params;
    const { searchParams } = new URL(request.url);
    const tokenParam =
      (searchParams.get("token") || request.headers.get("x-order-token") || "").trim();
    const emailParam = (searchParams.get("email") || "").trim().toLowerCase();

    const admin = await getCurrentAdmin();

    // Ak nie je prihlásený admin a nemá token, chráň e-mailové overovanie rate-limitom
    if (!admin && !tokenParam) {
      if (!emailParam) {
        return NextResponse.json(
          {
            error: "Na zobrazenie údajov objednávky je potrebné overenie e-mailom alebo tajným odkazom.",
            requiresVerification: true,
          },
          { status: 401 }
        );
      }

      const ip = getClientIp(request);
      const rl = checkRateLimit(`order_lookup:${ip}`, 8, 15 * 60 * 1000, true);
      if (!rl.allowed) {
        return NextResponse.json(
          { error: "Príliš veľa pokusov o overenie objednávky. Skúste to neskôr." },
          {
            status: 429,
            headers: { "Retry-After": String(rl.retryAfterSec) },
          }
        );
      }
    }

    const order = await getOrderByNumber(orderNumber);
    if (!order) {
      return NextResponse.json(
        { error: "Objednávka nebola nájdená alebo overovacie údaje nesedia.", requiresVerification: !admin },
        { status: 404 }
      );
    }

    const tokenAuthorized =
      Boolean(tokenParam && order.access_token) &&
      safeTokenEqual(tokenParam, order.access_token || "");
    const emailAuthorized =
      Boolean(emailParam) && emailParam === order.customer_email.trim().toLowerCase();

    if (!admin && !tokenAuthorized && !emailAuthorized) {
      return NextResponse.json(
        {
          error: "Neplatný overovací odkaz alebo e-mail k tejto objednávke.",
          requiresVerification: true,
        },
        { status: 401 }
      );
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

    // Zákazníkovi nikdy nevrátime interné admin poznámky ani surový access_token
    const { admin_note: _hiddenNote, access_token: _hiddenToken, ...publicOrder } = order;
    void _hiddenNote;
    void _hiddenToken;

    return NextResponse.json({
      order: publicOrder,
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
