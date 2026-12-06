import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/legal-content";

export function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand-mark" style={{ marginBottom: 18 }}>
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
            <p style={{ fontSize: "0.88rem", lineHeight: 1.75, maxWidth: 320, margin: "0 0 18px" }}>
              Rodinná slovenská čokoládovňa od roku 2000. Ručne vyrábané tabuľkové čokolády z
              prvotriedneho kakaa, lyofilizovaného ovocia a výberových orechov.
            </p>
            <div style={{ display: "flex", gap: 14, fontSize: "0.82rem", color: "var(--gold-300)" }}>
              <a href={COMPANY_INFO.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <span>·</span>
              <a href={COMPANY_INFO.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>

          <div>
            <div className="footer-heading">Kolekcie</div>
            <ul className="footer-links">
              <li>
                <Link href="/eshop">Všetky čokolády</Link>
              </li>
              <li>
                <Link href="/eshop?kategoria=horka-cokolada">Horká čokoláda (70 %)</Link>
              </li>
              <li>
                <Link href="/eshop?kategoria=mliecna-cokolada">Mliečna čokoláda (36 %)</Link>
              </li>
              <li>
                <Link href="/eshop?kategoria=biela-cokolada">Biela čokoláda</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Informácie</div>
            <ul className="footer-links">
              <li>
                <Link href="/o-nas">Náš príbeh & partneri</Link>
              </li>
              <li>
                <Link href="/kontakt">Kontakt & prevádzka</Link>
              </li>
              <li>
                <Link href="/obchodne-podmienky">Obchodné podmienky</Link>
              </li>
              <li>
                <Link href="/reklamacie">Reklamácie a vrátenie</Link>
              </li>
              <li>
                <Link href="/odstupenie-od-zmluvy">Odstúpenie od zmluvy</Link>
              </li>
              <li>
                <Link href="/gdpr">Ochrana osobných údajov (GDPR)</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Čokoládovňa</div>
            <div style={{ fontSize: "0.88rem", lineHeight: 1.8 }}>
              <strong style={{ color: "var(--ivory-50)" }}>{COMPANY_INFO.name}</strong>
              <br />
              {COMPANY_INFO.street}
              <br />
              {COMPANY_INFO.zip} {COMPANY_INFO.city}
              <br />
              IČO: {COMPANY_INFO.ico} · IČ DPH: {COMPANY_INFO.icDph}
              <br />
              <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: "var(--gold-300)" }}>
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name} — Všetky práva vyhradené. Všetky ceny
            sú uvedené vrátane 23 % DPH.
          </span>
          <Link href="/admin" style={{ color: "rgba(230, 204, 160, 0.65)" }}>
            Vstup do administrácie
          </Link>
        </div>
      </div>
    </footer>
  );
}
