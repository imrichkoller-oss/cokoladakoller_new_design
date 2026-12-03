"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, ThermometerSun, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_ITEMS = [
  { href: "/", label: "Domov" },
  { href: "/eshop", label: "Naše čokolády" },
  { href: "/o-nas", label: "Náš príbeh" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount, openCart, settings } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {settings.heat_notice_enabled && settings.heat_notice_text && (
        <div className="heat-banner no-print">
          <div className="heat-banner-inner">
            <ThermometerSun size={15} />
            <span>{settings.heat_notice_text}</span>
          </div>
        </div>
      )}

      <header className="site-header no-print">
        <div className="container header-inner">
          <Link href="/" className="brand-mark" aria-label="Čokoláda Koller — Domov">
            <span className="brand-emblem" aria-hidden="true">
              <span className="brand-diamond">
                <span />
                <span />
                <span />
                <span />
              </span>
            </span>
            <span className="brand-text">
              <span className="brand-sub">čokoláda</span>
              <span className="brand-name">KOLLER</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Hlavná navigácia">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link
              href="/admin"
              className="icon-btn"
              title="Administrácia e-shopu"
              style={{ padding: "0 12px" }}
            >
              <ShieldCheck size={16} />
              <span style={{ fontSize: "0.76rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Admin
              </span>
            </Link>

            <button
              type="button"
              id="open-cart-btn"
              className="icon-btn"
              onClick={openCart}
              aria-label="Otvoriť nákupný košík"
            >
              <ShoppingBag size={17} />
              <span>Košík</span>
              <span className="cart-badge">{itemCount}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/admin" onClick={() => setMobileOpen(false)}>
            Administrácia
          </Link>
        </div>
      </header>
    </>
  );
}
