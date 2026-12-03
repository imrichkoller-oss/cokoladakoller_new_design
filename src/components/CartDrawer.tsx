"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, Gift, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    giftWrapping,
    setGiftWrapping,
    settings,
  } = useCart();

  const minOrder = settings.min_order_amount;
  const freeShipping = settings.free_shipping_threshold;
  const missingMin = Math.max(0, Number((minOrder - subtotal).toFixed(2)));
  const missingFree = Math.max(0, Number((freeShipping - subtotal).toFixed(2)));
  const minPct = Math.min(100, (subtotal / Math.max(1, minOrder)) * 100);
  const freePct = Math.min(100, (subtotal / Math.max(1, freeShipping)) * 100);
  const estimatedTotal = subtotal + (giftWrapping && settings.gift_wrapping_enabled ? settings.gift_wrapping_price : 0);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? "open" : ""}`}
        onClick={closeCart}
        aria-hidden={!isOpen}
      />
      <aside
        className={`cart-drawer ${isOpen ? "open" : ""}`}
        aria-label="Nákupný košík"
        aria-hidden={!isOpen}
      >
        <div className="cart-drawer-header">
          <div>
            <h3 className="font-serif" style={{ fontSize: "1.55rem", color: "var(--ivory-50)" }}>
              Váš nákupný košík
            </h3>
            <span style={{ fontSize: "0.78rem", color: "var(--gold-300)" }}>
              Ručne vyrábané v Malinove
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Zavrieť košík"
            style={{
              background: "transparent",
              border: "1px solid var(--line-dark)",
              color: "var(--ivory-50)",
              width: 36,
              height: 36,
              borderRadius: "50%",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 16px" }}>
              <ShoppingBag size={42} color="var(--gold-500)" style={{ margin: "0 auto 16px" }} />
              <h4 className="font-serif" style={{ fontSize: "1.5rem", marginBottom: 8 }}>
                Váš košík je zatiaľ prázdny
              </h4>
              <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", marginBottom: 24 }}>
                Objavte naše poctivé horké, mliečne a biele čokolády s lyofilizovaným ovocím a orechmi.
              </p>
              <Link href="/eshop" className="btn btn-dark" onClick={closeCart}>
                Prezrieť čokolády
              </Link>
            </div>
          ) : (
            <>
              {missingMin > 0 ? (
                <div className="cart-progress-box">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span>
                      Do minimálnej objednávky ({formatPrice(minOrder)}) chýba{" "}
                      <strong>{formatPrice(missingMin)}</strong>
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${minPct}%` }} />
                  </div>
                </div>
              ) : (
                <div className="cart-progress-box">
                  {missingFree > 0 ? (
                    <span>
                      Pridajte ešte <strong>{formatPrice(missingFree)}</strong> pre dopravu zdarma
                    </span>
                  ) : (
                    <span style={{ color: "var(--success)", fontWeight: 600 }}>
                      Gratulujeme! Získali ste dopravu kuriérom alebo na poštu zdarma.
                    </span>
                  )}
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${missingFree === 0 ? "done" : ""}`}
                      style={{ width: `${freePct}%` }}
                    />
                  </div>
                </div>
              )}

              <div>
                {items.map((item) => (
                  <div key={item.productId} className="cart-item-row">
                    <img src={item.image_url} alt={item.name} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Link
                        href={`/produkt/${item.slug}`}
                        onClick={closeCart}
                        style={{
                          fontFamily: "var(--font-serif), serif",
                          fontSize: "1.08rem",
                          fontWeight: 600,
                          display: "block",
                          lineHeight: 1.25,
                          marginBottom: 4,
                        }}
                      >
                        {item.name}
                      </Link>
                      <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginBottom: 10 }}>
                        {item.weight_grams} g · {formatPrice(item.price)} / ks
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div className="qty-stepper" style={{ transform: "scale(0.86)", transformOrigin: "left" }}>
                          <button
                            type="button"
                            aria-label="Znížiť množstvo"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Zvýšiť množstvo"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <strong style={{ fontFamily: "var(--font-serif), serif", fontSize: "1.15rem" }}>
                            {formatPrice(item.price * item.quantity)}
                          </strong>
                          <button
                            type="button"
                            aria-label="Odstrániť položku"
                            onClick={() => removeItem(item.productId)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "var(--ink-400)",
                              cursor: "pointer",
                              padding: 4,
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {settings.gift_wrapping_enabled && (
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    marginTop: 18,
                    padding: "14px 16px",
                    background: "var(--ivory-card)",
                    border: giftWrapping
                      ? "1px solid var(--gold-500)"
                      : "1px solid var(--line-light-strong)",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={giftWrapping}
                    onChange={(e) => setGiftWrapping(e.target.checked)}
                    style={{ marginTop: 3, accentColor: "var(--cocoa-900)" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: "0.86rem" }}>
                        <Gift size={15} color="var(--gold-600)" /> Darčekové balenie
                      </span>
                      <span style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--gold-600)" }}>
                        +{formatPrice(settings.gift_wrapping_price)}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginTop: 3 }}>
                      {settings.gift_wrapping_label}
                    </div>
                  </div>
                </label>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-row" style={{ fontSize: "0.9rem", color: "var(--ink-500)" }}>
              <span>Medzisúčet (s DPH {settings.vat_rate} %)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {giftWrapping && settings.gift_wrapping_enabled && (
              <div className="summary-row" style={{ fontSize: "0.9rem", color: "var(--ink-500)" }}>
                <span>Darčekové balenie</span>
                <span>{formatPrice(settings.gift_wrapping_price)}</span>
              </div>
            )}
            <div className="summary-total" style={{ marginTop: 8, paddingTop: 12, marginBottom: 16 }}>
              <span style={{ fontSize: "1.15rem" }}>Odhad spolu</span>
              <span>{formatPrice(estimatedTotal)}</span>
            </div>

            <Link
              href="/pokladna"
              id="drawer-checkout-link"
              className="btn btn-gold"
              style={{ width: "100%" }}
              onClick={closeCart}
            >
              Prejsť k pokladni <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
