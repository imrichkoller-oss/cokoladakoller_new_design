"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Gift,
  Tag,
  Truck,
  Store,
  Mailbox,
  Package,
  CreditCard,
  QrCode,
  Banknote,
  Wallet,
  ShieldCheck,
  AlertTriangle,
  Check,
  ArrowLeft,
} from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import type { PaymentMethod, ShippingMethod } from "@/lib/types";

function ShippingMethodIcon({ method }: { method: ShippingMethod }) {
  const key = `${method.code} ${method.name}`.toLowerCase();
  if (method.is_pickup || key.includes("odber") || key.includes("malinovo")) {
    return <Store size={16} color="var(--gold-600)" />;
  }
  if (key.includes("post") || key.includes("pošt")) {
    return <Mailbox size={16} color="var(--gold-600)" />;
  }
  if (key.includes("packet") || key.includes("z-box") || key.includes("vydajn") || key.includes("výdajn")) {
    return <Package size={16} color="var(--gold-600)" />;
  }
  return <Truck size={16} color="var(--gold-600)" />;
}

function PaymentMethodIcon({ method }: { method: PaymentMethod }) {
  const key = `${method.code} ${method.name}`.toLowerCase();
  if (key.includes("bank") || key.includes("prevod") || key.includes("qr")) {
    return <QrCode size={16} color="var(--gold-600)" />;
  }
  if (key.includes("cod") || key.includes("dobierk")) {
    return <Banknote size={16} color="var(--gold-600)" />;
  }
  if (key.includes("cash") || key.includes("hotovos")) {
    return <Wallet size={16} color="var(--gold-600)" />;
  }
  return <CreditCard size={16} color="var(--gold-600)" />;
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    clearCart,
    giftWrapping,
    setGiftWrapping,
    giftNote,
    setGiftNote,
    coupon,
    setCoupon,
    settings,
  } = useCart();

  const [shippingMethods, setShippingMethods] = useState<ShippingMethod[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  const [selectedShippingId, setSelectedShippingId] = useState<number | null>(null);
  const [selectedPaymentId, setSelectedPaymentId] = useState<number | null>(null);

  // Customer fields
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isCompany, setIsCompany] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [companyIco, setCompanyIco] = useState("");
  const [companyDic, setCompanyDic] = useState("");
  const [companyIcDph, setCompanyIcDph] = useState("");

  // Address fields
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  // Submission
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/checkout/options")
      .then((r) => r.json())
      .then((data) => {
        const ships: ShippingMethod[] = data.shippingMethods || [];
        const pays: PaymentMethod[] = data.paymentMethods || [];
        setShippingMethods(ships);
        setPaymentMethods(pays);
        if (ships.length) setSelectedShippingId(ships[0].id);
        if (pays.length) setSelectedPaymentId(pays[0].id);
      })
      .catch(() => setError("Nepodarilo sa načítať možnosti dopravy a platby."))
      .finally(() => setLoadingOptions(false));
  }, []);

  const selectedShipping = useMemo(
    () => shippingMethods.find((s) => s.id === selectedShippingId) || null,
    [shippingMethods, selectedShippingId]
  );

  const availablePayments = useMemo(() => {
    if (!selectedShipping) return paymentMethods;
    return paymentMethods.filter((p) => {
      if (p.only_pickup && !selectedShipping.is_pickup) return false;
      if (p.exclude_pickup && selectedShipping.is_pickup) return false;
      return true;
    });
  }, [paymentMethods, selectedShipping]);

  useEffect(() => {
    if (
      availablePayments.length &&
      !availablePayments.some((p) => p.id === selectedPaymentId)
    ) {
      setSelectedPaymentId(availablePayments[0].id);
    }
  }, [availablePayments, selectedPaymentId]);

  const selectedPayment = useMemo(
    () => availablePayments.find((p) => p.id === selectedPaymentId) || null,
    [availablePayments, selectedPaymentId]
  );

  const shippingPrice = useMemo(() => {
    if (!selectedShipping) return 0;
    if (
      selectedShipping.free_above != null &&
      subtotal >= selectedShipping.free_above
    ) {
      return 0;
    }
    return selectedShipping.price;
  }, [selectedShipping, subtotal]);

  const paymentFee = selectedPayment ? selectedPayment.fee : 0;
  const giftFee =
    giftWrapping && settings.gift_wrapping_enabled ? settings.gift_wrapping_price : 0;
  const discountAmount = coupon ? coupon.discount_amount : 0;
  const total = Math.max(
    0,
    Number((subtotal - discountAmount + shippingPrice + paymentFee + giftFee).toFixed(2))
  );
  const vatAmount = Number(
    (total - total / (1 + (settings.vat_rate || 23) / 100)).toFixed(2)
  );
  const belowMinOrder = subtotal < settings.min_order_amount;

  const handleApplyCoupon = async () => {
    setCouponError("");
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput.trim(), subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error || "Neplatný kupón.");
        setCoupon(null);
      } else {
        setCoupon(data.coupon);
      }
    } catch {
      setCouponError("Kupón sa nepodarilo overiť.");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (belowMinOrder) {
      setError(
        `Minimálna hodnota objednávky je ${formatPrice(settings.min_order_amount)}.`
      );
      return;
    }
    if (!agreeTerms) {
      setError("Prosím potvrďte súhlas s obchodnými podmienkami a spracovaním osobných údajov.");
      return;
    }
    if (!selectedShipping || !selectedPayment) {
      setError("Vyberte spôsob dopravy a platby.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          company_name: isCompany ? companyName : null,
          company_ico: isCompany ? companyIco : null,
          company_dic: isCompany ? companyDic : null,
          company_ic_dph: isCompany ? companyIcDph : null,
          shipping_street: street,
          shipping_city: city,
          shipping_zip: zip,
          shipping_country: "Slovenská republika",
          shipping_method_id: selectedShipping.id,
          payment_method_id: selectedPayment.id,
          gift_wrapping: giftWrapping,
          gift_note: giftNote,
          coupon_code: coupon?.code || null,
          customer_note: customerNote,
          website: "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Objednávku sa nepodarilo odoslať.");
        return;
      }
      clearCart();
      const tokenQuery = data.order.access_token
        ? `?token=${encodeURIComponent(data.order.access_token)}`
        : "";
      router.push(
        `/objednavka/${encodeURIComponent(data.order.order_number)}${tokenQuery}`
      );
    } catch {
      setError("Nastala chyba pri odosielaní objednávky.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <StoreShell>
      <section className="page-hero" style={{ padding: "48px 0 42px" }}>
        <div className="container">
          <div className="eyebrow eyebrow-light">Dokončenie objednávky</div>
          <h1 className="page-hero-title">Pokladňa</h1>
          <p className="page-hero-sub">
            Starostlivo zabalené a ručne skontrolované priamo v našej čokoládovni v Malinove.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          {items.length === 0 ? (
            <div className="panel-card" style={{ textAlign: "center", padding: "64px 24px" }}>
              <h2 className="font-serif" style={{ fontSize: "2rem", marginBottom: 12 }}>
                Váš košík je prázdny
              </h2>
              <p style={{ color: "var(--ink-500)", marginBottom: 24 }}>
                Vyberte si najprv obľúbené čokolády z nášho katalógu.
              </p>
              <Link href="/eshop" className="btn btn-gold">
                <ArrowLeft size={16} /> Späť do e-shopu
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="checkout-grid">
              <div>
                {belowMinOrder && (
                  <div className="alert alert-warning" style={{ display: "flex", gap: 12 }}>
                    <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>Minimálna hodnota objednávky je {formatPrice(settings.min_order_amount)}.</strong>{" "}
                      Pridajte prosím čokolády v hodnote aspoň{" "}
                      <strong>{formatPrice(settings.min_order_amount - subtotal)}</strong>.{" "}
                      <Link href="/eshop" style={{ textDecoration: "underline" }}>
                        Doplniť košík →
                      </Link>
                    </div>
                  </div>
                )}

                {error && <div className="alert alert-danger">{error}</div>}

                {/* STEP 1: CUSTOMER DETAILS */}
                <div className="panel-card">
                  <h2 className="panel-title">
                    <span className="step-num">1</span> Kontaktné údaje
                  </h2>
                  <div className="form-grid">
                    <div className="form-field full">
                      <label className="form-label" htmlFor="cust-name">
                        Meno a priezvisko *
                      </label>
                      <input
                        id="cust-name"
                        required
                        className="input"
                        placeholder="Napr. Jana Kováčová"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="cust-email">
                        E-mail *
                      </label>
                      <input
                        id="cust-email"
                        type="email"
                        required
                        className="input"
                        placeholder="meno@email.sk"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="cust-phone">
                        Telefón *
                      </label>
                      <input
                        id="cust-phone"
                        required
                        className="input"
                        placeholder="+421 9XX XXX XXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                      />
                    </div>

                    <div className="form-field full" style={{ marginTop: 6 }}>
                      <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: "0.9rem" }}>
                        <input
                          type="checkbox"
                          checked={isCompany}
                          onChange={(e) => setIsCompany(e.target.checked)}
                          style={{ accentColor: "var(--cocoa-900)" }}
                        />
                        <span>Nakupujem na firmu (vyplniť IČO / DIČ)</span>
                      </label>
                    </div>

                    {isCompany && (
                      <>
                        <div className="form-field full">
                          <label className="form-label">Názov spoločnosti</label>
                          <input
                            className="input"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                          />
                        </div>
                        <div className="form-field">
                          <label className="form-label">IČO</label>
                          <input
                            className="input"
                            value={companyIco}
                            onChange={(e) => setCompanyIco(e.target.value)}
                          />
                        </div>
                        <div className="form-field">
                          <label className="form-label">DIČ / IČ DPH</label>
                          <input
                            className="input"
                            value={companyDic}
                            onChange={(e) => {
                              setCompanyDic(e.target.value);
                              setCompanyIcDph(e.target.value);
                            }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* STEP 2: SHIPPING */}
                <div className="panel-card">
                  <h2 className="panel-title">
                    <span className="step-num">2</span> Spôsob dopravy
                  </h2>
                  {loadingOptions ? (
                    <p style={{ color: "var(--ink-500)" }}>Načítavam možnosti dopravy...</p>
                  ) : (
                    <div className="choice-list">
                      {shippingMethods.map((method) => {
                        const isFree =
                          method.price === 0 ||
                          (method.free_above != null && subtotal >= method.free_above);
                        const selected = selectedShippingId === method.id;
                        return (
                          <label
                            key={method.id}
                            className={`choice-option ${selected ? "selected" : ""}`}
                          >
                            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                              <input
                                type="radio"
                                name="shipping_method"
                                checked={selected}
                                onChange={() => setSelectedShippingId(method.id)}
                                style={{ marginTop: 4, accentColor: "var(--cocoa-900)" }}
                              />
                              <div>
                                <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                                  <ShippingMethodIcon method={method} /> {method.name}
                                </div>
                                {method.description && (
                                  <div style={{ fontSize: "0.83rem", color: "var(--ink-500)", marginTop: 4 }}>
                                    {method.description}
                                  </div>
                                )}
                                <div style={{ fontSize: "0.76rem", color: "var(--gold-600)", marginTop: 4 }}>
                                  Dodanie: {method.estimated_days}
                                </div>
                              </div>
                            </div>
                            <strong style={{ whiteSpace: "nowrap", color: isFree ? "var(--success)" : "var(--cocoa-900)" }}>
                              {isFree ? "Zdarma" : formatPrice(method.price)}
                            </strong>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {selectedShipping && !selectedShipping.is_pickup && (
                    <div className="form-grid" style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--line-light)" }}>
                      <div className="form-field full">
                        <label className="form-label" htmlFor="ship-street">
                          Ulica a číslo domu *
                        </label>
                        <input
                          id="ship-street"
                          required
                          className="input"
                          placeholder="Napr. Hlavná 24"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="ship-city">
                          Mesto / Obec *
                        </label>
                        <input
                          id="ship-city"
                          required
                          className="input"
                          placeholder="Bratislava"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="ship-zip">
                          PSČ *
                        </label>
                        <input
                          id="ship-zip"
                          required
                          className="input"
                          placeholder="811 01"
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* STEP 3: PAYMENT */}
                <div className="panel-card">
                  <h2 className="panel-title">
                    <span className="step-num">3</span> Spôsob platby
                  </h2>
                  <div className="choice-list">
                    {availablePayments.map((pay) => {
                      const selected = selectedPaymentId === pay.id;
                      return (
                        <label
                          key={pay.id}
                          className={`choice-option ${selected ? "selected" : ""}`}
                        >
                          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                            <input
                              type="radio"
                              name="payment_method"
                              checked={selected}
                              onChange={() => setSelectedPaymentId(pay.id)}
                              style={{ marginTop: 4, accentColor: "var(--cocoa-900)" }}
                            />
                            <div>
                              <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                                <PaymentMethodIcon method={pay} /> {pay.name}
                              </div>
                              {pay.description && (
                                <div style={{ fontSize: "0.83rem", color: "var(--ink-500)", marginTop: 4 }}>
                                  {pay.description}
                                </div>
                              )}
                            </div>
                          </div>
                          <strong style={{ whiteSpace: "nowrap" }}>
                            {pay.fee === 0 ? "Zdarma" : `+${formatPrice(pay.fee)}`}
                          </strong>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 4: GIFT WRAPPING & NOTE */}
                <div className="panel-card">
                  <h2 className="panel-title">
                    <span className="step-num">4</span> Darčekové balenie & poznámka
                  </h2>

                  {settings.gift_wrapping_enabled && (
                    <div style={{ marginBottom: 20 }}>
                      <label
                        className={`choice-option ${giftWrapping ? "selected" : ""}`}
                        style={{ marginBottom: giftWrapping ? 14 : 0 }}
                      >
                        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                          <input
                            type="checkbox"
                            checked={giftWrapping}
                            onChange={(e) => setGiftWrapping(e.target.checked)}
                            style={{ marginTop: 4, accentColor: "var(--cocoa-900)" }}
                          />
                          <div>
                            <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                              <Gift size={15} color="var(--gold-600)" /> Pridať luxusné darčekové balenie
                            </div>
                            <div style={{ fontSize: "0.83rem", color: "var(--ink-500)", marginTop: 4 }}>
                              {settings.gift_wrapping_label}
                            </div>
                          </div>
                        </div>
                        <strong style={{ whiteSpace: "nowrap", color: "var(--gold-600)" }}>
                          +{formatPrice(settings.gift_wrapping_price)}
                        </strong>
                      </label>

                      {giftWrapping && (
                        <div className="form-field">
                          <label className="form-label">Text osobného venovania na kartičku</label>
                          <textarea
                            rows={2}
                            className="textarea"
                            placeholder="Napr. Všetko najlepšie k narodeninám..."
                            value={giftNote}
                            onChange={(e) => setGiftNote(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="form-field">
                    <label className="form-label">Poznámka k objednávke (voliteľné)</label>
                    <textarea
                      rows={2}
                      className="textarea"
                      placeholder="Čas doručenia, informácie pre kuriéra alebo termín osobného odberu..."
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT SIDEBAR SUMMARY */}
              <aside className="summary-sticky">
                <div className="panel-card">
                  <h3 className="font-serif" style={{ fontSize: "1.65rem", marginBottom: 18 }}>
                    Súhrn objednávky
                  </h3>

                  <div style={{ borderBottom: "1px solid var(--line-light)", paddingBottom: 14, marginBottom: 16 }}>
                    {items.map((item) => (
                      <div
                        key={item.productId}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                          padding: "8px 0",
                          fontSize: "0.9rem",
                        }}
                      >
                        <div style={{ display: "flex", gap: 10, alignItems: "center", minWidth: 0 }}>
                          <img
                            src={item.image_url}
                            alt={item.name}
                            style={{ width: 44, height: 44, objectFit: "cover", border: "1px solid var(--line-light)" }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 500, lineHeight: 1.25 }}>{item.name}</div>
                            <div style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                              {item.quantity} × {formatPrice(item.price)}
                            </div>
                          </div>
                        </div>
                        <strong style={{ whiteSpace: "nowrap" }}>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Box */}
                  <div style={{ marginBottom: 18 }}>
                    <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                      <Tag size={13} /> Zľavový kupón
                    </label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        className="input"
                        placeholder="Napr. KOLLER10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn btn-dark btn-sm"
                        onClick={handleApplyCoupon}
                        disabled={couponLoading}
                      >
                        Použiť
                      </button>
                    </div>
                    {couponError && (
                      <div style={{ color: "var(--danger)", fontSize: "0.8rem", marginTop: 6 }}>
                        {couponError}
                      </div>
                    )}
                    {coupon && (
                      <div
                        style={{
                          marginTop: 8,
                          padding: "8px 12px",
                          background: "var(--success-bg)",
                          color: "var(--success)",
                          fontSize: "0.82rem",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>
                          <Check size={14} style={{ display: "inline", marginRight: 4 }} />
                          Kupón <strong>{coupon.code}</strong> (−{formatPrice(coupon.discount_amount)})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setCoupon(null);
                            setCouponInput("");
                          }}
                          style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", textDecoration: "underline" }}
                        >
                          Zrušiť
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="summary-row">
                    <span>Tovar (vrátane DPH)</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="summary-row" style={{ color: "var(--success)" }}>
                      <span>Zľava ({coupon?.code})</span>
                      <span>−{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span>Doprava</span>
                    <span>{shippingPrice === 0 ? "Zdarma" : formatPrice(shippingPrice)}</span>
                  </div>
                  {paymentFee > 0 && (
                    <div className="summary-row">
                      <span>Poplatok za platbu</span>
                      <span>{formatPrice(paymentFee)}</span>
                    </div>
                  )}
                  {giftFee > 0 && (
                    <div className="summary-row">
                      <span>Darčekové balenie</span>
                      <span>{formatPrice(giftFee)}</span>
                    </div>
                  )}

                  <div className="summary-total">
                    <span>Spolu k úhrade</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", textAlign: "right", marginBottom: 18 }}>
                    Z toho DPH ({settings.vat_rate} %): {formatPrice(vatAmount)}
                  </div>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      fontSize: "0.82rem",
                      color: "var(--ink-700)",
                      marginBottom: 20,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      id="agree-terms-checkbox"
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      style={{ marginTop: 3, accentColor: "var(--cocoa-900)" }}
                    />
                    <span>
                      Súhlasím so{" "}
                      <Link href="/obchodne-podmienky" target="_blank" style={{ textDecoration: "underline" }}>
                        Všeobecnými obchodnými podmienkami
                      </Link>{" "}
                      a beriem na vedomie{" "}
                      <Link href="/gdpr" target="_blank" style={{ textDecoration: "underline" }}>
                        zásady ochrany osobných údajov (GDPR)
                      </Link>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    id="submit-order-btn"
                    className="btn btn-gold"
                    style={{ width: "100%" }}
                    disabled={submitting || belowMinOrder}
                  >
                    <ShieldCheck size={17} />
                    {submitting ? "Odosielam objednávku..." : "Objednať s povinnosťou platby"}
                  </button>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </StoreShell>
  );
}
