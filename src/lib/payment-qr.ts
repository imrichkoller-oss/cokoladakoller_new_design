import QRCode from "qrcode";

export interface PaymentQrInput {
  iban: string;
  bic: string;
  recipientName: string;
  amount: number;
  variableSymbol: string;
  orderNumber: string;
}

/**
 * Generates an EPC/SEPA QR Code (standard supported by Slovak & EU mobile banking apps)
 * encoding recipient IBAN, BIC, EUR amount, and reference / variable symbol.
 */
export async function generateSepaPaymentQrDataUrl(
  input: PaymentQrInput
): Promise<string> {
  const cleanIban = input.iban.replace(/\s+/g, "").toUpperCase();
  const amountStr = `EUR${input.amount.toFixed(2)}`;
  const remittance = `VS${input.variableSymbol} Objednavka ${input.orderNumber}`.slice(
    0,
    140
  );

  // EPC069-12 SEPA Credit Transfer QR payload
  const payload = [
    "BCD",
    "002",
    "1",
    "SCT",
    input.bic || "",
    input.recipientName.slice(0, 70),
    cleanIban,
    amountStr,
    "",
    "",
    remittance,
    "",
  ].join("\n");

  return QRCode.toDataURL(payload, {
    width: 220,
    margin: 2,
    color: {
      dark: "#1B120C",
      light: "#FBF8F3",
    },
    errorCorrectionLevel: "M",
  });
}
