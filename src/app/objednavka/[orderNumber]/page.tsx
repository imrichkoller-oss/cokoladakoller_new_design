"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Copy, Check, Printer, ArrowRight, Gift, Lock } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import type { Order } from "@/lib/types";
import { formatDateSk, formatPrice } from "@/lib/format";

export default function OrderConfirmationPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = params?.orderNumber || "";
  const [order, setOrder] = useState<Order | null>(null);
  const [bank, setBank] = useState<{ iban: string; bic: string; recipient: string } | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState("");
  const [verifyError, setVerifyError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const fetchOrder = async (opts?: { token?: string; email?: string }) => {
    const qs = new URLSearchParams();
    if (opts?.token) qs.set("token", opts.token);
    if (opts?.email) qs.set("email", opts.email);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";

    const res = await fetch(`/api/orders/${encodeURIComponent(orderNumber)}${suffix}`);
    const data = await res.json().catch(() => null);

    if (res.ok && data?.order) {
      setOrder(data.order);
      setBank(data.bank);
      setQrDataUrl(data.qrDataUrl);
      setNeedsVerification(false);
      setVerifyError("");
      return true;
    }

    if (res.status === 401 || data?.requiresVerification) {
      setNeedsVerification(true);
      if (opts?.email) {
        setVerifyError(data?.error || "Zadaný e-mail sa nezhoduje s objednávkou.");
      }
      return false;
    }

    if (res.status === 429) {
      setNeedsVerification(true);
      setVerifyError(data?.error || "Príliš veľa pokusov. Skúste neskôr.");
      return false;
    }

    setVerifyError(data?.error || "Objednávka nebola nájdená.");
    return false;
  };

  useEffect(() => {
    if (!orderNumber) return;
    const sp = new URLSearchParams(window.location.search);
    const token = sp.get("token") || undefined;
    fetchOrder({ token }).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderNumber]);

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError("");
    setVerifying(true);
    try {
      await fetchOrder({ email: verifyEmail.trim() });
    } finally {
      setVerifying(false);
    }
  };

  const copyText = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <StoreShell>
      <section className="section section-tight">
        <div className="container" style={{ maxWidth: 960 }}>
          {loading ? (
            <div className="panel-card" style={{ textAlign: "center", padding: 60 }}>
              Načítavam potvrdenie objednávky...
            </div>
          ) : needsVerification ? (
            <div className="panel-card" style={{ maxWidth: 520, margin: "0 auto", padding: "40px 34px" }}>
              <div style={{ textAlign: "center", marginBottom: 22 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    margin: "0 auto 14px",
                    borderRadius: "50%",
                    background: "var(--cocoa-900)",
                    color: "var(--gold-300)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Lock size={20} />
                </div>
                <div className="eyebrow eyebrow-center">Ochrana osobných údajov</div>
                <h1 className="font-serif" style={{ fontSize: "2rem", marginBottom: 8 }}>
                  Overenie objednávky {orderNumber}
                </h1>
                <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", margin: 0 }}>
                  Pre zobrazenie detailu a podkladov k platbe zadajte e-mailovú adresu použitú pri
                  vytvorení objednávky.
                </p>
              </div>

              {verifyError && <div className="alert alert-danger">{verifyError}</div>}

              <form onSubmit={handleVerifySubmit} style={{ display: "grid", gap: 16 }}>
                <div className="form-field">
                  <label className="form-label" htmlFor="verify-order-email">
                    E-mail z objednávky
                  </label>
                  <input
                    id="verify-order-email"
                    type="email"
                    required
                    className="input"
                    placeholder="meno@email.sk"
                    value={verifyEmail}
                    onChange={(e) => setVerifyEmail(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-gold"
                  style={{ width: "100%" }}
                  disabled={verifying}
                >
                  {verifying ? "Overujem..." : "Zobraziť objednávku"}
                </button>
              </form>
            </div>
          ) : !order ? (
            <div className="panel-card" style={{ textAlign: "center", padding: 60 }}>
              <h1 className="font-serif" style={{ fontSize: "2.2rem", marginBottom: 12 }}>
                Objednávka nebola nájdená
              </h1>
              <Link href="/eshop" className="btn btn-dark">
                Späť do e-shopu
              </Link>
            </div>
          ) : (
            <>
              <div
                className="panel-card"
                style={{
                  background: "var(--cocoa-900)",
                  color: "var(--ivory-50)",
                  borderColor: "var(--line-dark)",
                  textAlign: "center",
                  padding: "44px 32px",
                }}
              >
                <CheckCircle2 size={46} color="var(--gold-300)" style={{ margin: "0 auto 16px" }} />
                <div className="eyebrow eyebrow-center eyebrow-light">Ďakujeme za vašu dôveru</div>
                <h1 className="font-serif" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", color: "var(--ivory-50)", marginBottom: 10 }}>
                  Objednávka {order.order_number} bola prijatá
                </h1>
                <p style={{ color: "rgba(250, 246, 240, 0.78)", maxWidth: 560, margin: "0 auto" }}>
                  Potvrdenie objednávky evidujeme pre <strong>{order.customer_name}</strong> (
                  {order.customer_email}). Vytvorené {formatDateSk(order.created_at)}.
                </p>
              </div>

              {/* BANK TRANSFER + QR PAYMENT BLOCK */}
              {order.payment_method_code === "bank-transfer" && bank && (
                <div className="panel-card" style={{ borderLeft: "3px solid var(--gold-500)" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: qrDataUrl ? "1fr auto" : "1fr",
                      gap: 32,
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div className="eyebrow">Podklady k bankovému prevodu</div>
                      <h2 className="font-serif" style={{ fontSize: "1.8rem", marginBottom: 18 }}>
                        Úhrada prevodom alebo cez mobilnú banku
                      </h2>

                      <div style={{ display: "grid", gap: 12, fontSize: "0.94rem" }}>
                        {[
                          { key: "iban", label: "IBAN", value: bank.iban },
                          { key: "vs", label: "Variabilný symbol", value: order.variable_symbol },
                          { key: "amount", label: "Suma k úhrade", value: formatPrice(order.total) },
                          { key: "rec", label: "Príjemca", value: bank.recipient },
                        ].map((row) => (
                          <div
                            key={row.key}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "10px 14px",
                              background: "var(--ivory-50)",
                              border: "1px solid var(--line-light)",
                              gap: 12,
                            }}
                          >
                            <div>
                              <span style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-500)", display: "block" }}>
                                {row.label}
                              </span>
                              <strong style={{ fontSize: "1.02rem" }}>{row.value}</strong>
                            </div>
                            <button
                              type="button"
                              className="no-print"
                              onClick={() => copyText(row.key, row.value)}
                              style={{
                                background: "transparent",
                                border: "1px solid var(--line-light-strong)",
                                padding: "6px 10px",
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 5,
                                fontSize: "0.76rem",
                              }}
                            >
                              {copiedField === row.key ? <Check size={14} /> : <Copy size={14} />}
                              {copiedField === row.key ? "Skopírované" : "Kopírovať"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {qrDataUrl && (
                      <div style={{ textAlign: "center" }}>
                        <div
                          style={{
                            border: "1px solid var(--line-light-strong)",
                            padding: 12,
                            background: "var(--ivory-50)",
                            display: "inline-block",
                          }}
                        >
                          <img src={qrDataUrl} alt="SEPA QR platba" width={190} height={190} />
                        </div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-500)", marginTop: 8, maxWidth: 210 }}>
                          Naskenujte QR kód v mobilnej banke (SEPA / EPC platba)
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ORDER DETAILS */}
              <div className="panel-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 22 }}>
                  <h2 className="font-serif" style={{ fontSize: "1.75rem" }}>
                    Položky objednávky
                  </h2>
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm no-print"
                    onClick={() => window.print()}
                  >
                    <Printer size={15} /> Vytlačiť potvrdenie
                  </button>
                </div>

                <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Produkt</th>
                        <th>Kód</th>
                        <th>Množstvo</th>
                        <th>Cena / ks</th>
                        <th style={{ textAlign: "right" }}>Spolu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(order.items || []).map((it) => (
                        <tr key={it.id}>
                          <td>
                            <strong>{it.product_name}</strong>
                          </td>
                          <td>{it.product_sku || "—"}</td>
                          <td>{it.quantity} ks</td>
                          <td>{formatPrice(it.unit_price)}</td>
                          <td style={{ textAlign: "right", fontWeight: 600 }}>
                            {formatPrice(it.line_total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="form-grid" style={{ gap: 28 }}>
                  <div>
                    <h4 className="form-label" style={{ marginBottom: 8 }}>Doručenie & platba</h4>
                    <p style={{ margin: "0 0 6px", fontSize: "0.92rem" }}>
                      <strong>{order.customer_name}</strong>
                      {order.company_name ? ` (${order.company_name})` : ""}
                    </p>
                    <p style={{ margin: "0 0 6px", fontSize: "0.9rem", color: "var(--ink-700)" }}>
                      {order.shipping_street}, {order.shipping_zip} {order.shipping_city}
                    </p>
                    <p style={{ margin: "0 0 6px", fontSize: "0.9rem", color: "var(--ink-700)" }}>
                      Doprava: <strong>{order.shipping_method_name}</strong>
                    </p>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-700)" }}>
                      Platba: <strong>{order.payment_method_name}</strong>
                    </p>
                    {order.gift_wrapping && (
                      <div style={{ marginTop: 12, padding: "10px 14px", background: "var(--ivory-100)", fontSize: "0.86rem" }}>
                        <Gift size={14} style={{ display: "inline", marginRight: 6 }} />
                        <strong>Darčekové balenie</strong>
                        {order.gift_note && <div style={{ marginTop: 4 }}>Venovanie: „{order.gift_note}“</div>}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="summary-row">
                      <span>Medzisúčet</span>
                      <span>{formatPrice(order.subtotal)}</span>
                    </div>
                    {order.discount_amount > 0 && (
                      <div className="summary-row" style={{ color: "var(--success)" }}>
                        <span>Zľava ({order.coupon_code})</span>
                        <span>−{formatPrice(order.discount_amount)}</span>
                      </div>
                    )}
                    <div className="summary-row">
                      <span>Doprava</span>
                      <span>{order.shipping_price === 0 ? "Zdarma" : formatPrice(order.shipping_price)}</span>
                    </div>
                    {order.payment_fee > 0 && (
                      <div className="summary-row">
                        <span>Poplatok za platbu</span>
                        <span>{formatPrice(order.payment_fee)}</span>
                      </div>
                    )}
                    {order.gift_wrapping_fee > 0 && (
                      <div className="summary-row">
                        <span>Darčekové balenie</span>
                        <span>{formatPrice(order.gift_wrapping_fee)}</span>
                      </div>
                    )}
                    <div className="summary-total">
                      <span>Celkom s DPH</span>
                      <span>{formatPrice(order.total)}</span>
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", textAlign: "right" }}>
                      Z toho DPH {order.vat_rate} %: {formatPrice(order.vat_amount)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="no-print" style={{ textAlign: "center", marginTop: 28 }}>
                <Link href="/eshop" className="btn btn-dark">
                  Pokračovať v nákupe <ArrowRight size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </StoreShell>
  );
}
