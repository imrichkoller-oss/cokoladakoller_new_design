import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Building2, Landmark } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { COMPANY_INFO } from "@/data/legal-content";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktné údaje čokoládovne Čokoláda Koller, s. r. o. v Malinove — výroba, obchod a dodávatelia.",
};

export default function ContactPage() {
  return (
    <StoreShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow eyebrow-light">Sme tu pre vás</div>
          <h1 className="page-hero-title">Kontakt</h1>
          <p className="page-hero-sub">
            Máte otázku k objednávke, záujem o spoluprácu alebo firemné darčeky? Radi sa s vami
            spojíme priamo z našej dielne v Malinove.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="collections-grid" style={{ marginBottom: 40 }}>
            {COMPANY_INFO.contacts.map((c) => (
              <div key={c.department} className="panel-card" style={{ marginBottom: 0 }}>
                <div className="eyebrow">{c.department}</div>
                <h2 className="font-serif" style={{ fontSize: "1.8rem", marginBottom: 16 }}>
                  {c.person}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.94rem" }}>
                  <a
                    href={`tel:${c.phone.replace(/\s+/g, "")}`}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--ink-700)" }}
                  >
                    <Phone size={16} color="var(--gold-600)" /> {c.phone}
                  </a>
                  <a
                    href={`mailto:${c.email}`}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--ink-700)" }}
                  >
                    <Mail size={16} color="var(--gold-600)" /> {c.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="form-grid" style={{ gap: 28 }}>
            <div className="panel-card" style={{ marginBottom: 0 }}>
              <h3 className="font-serif" style={{ fontSize: "1.7rem", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
                <MapPin size={20} color="var(--gold-600)" /> Sídlo a osobný odber
              </h3>
              <p style={{ margin: "0 0 8px", fontWeight: 600 }}>{COMPANY_INFO.name}</p>
              <p style={{ margin: "0 0 14px", color: "var(--ink-700)" }}>
                {COMPANY_INFO.street}
                <br />
                {COMPANY_INFO.zip} {COMPANY_INFO.city}
                <br />
                {COMPANY_INFO.country}
              </p>
              <p style={{ fontSize: "0.88rem", color: "var(--ink-500)", margin: 0 }}>
                Osobný odber je možný po potvrdení pripravenia objednávky e-mailom alebo telefonicky.
              </p>
            </div>

            <div className="panel-card" style={{ marginBottom: 0 }}>
              <h3 className="font-serif" style={{ fontSize: "1.7rem", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
                <Building2 size={20} color="var(--gold-600)" /> Fakturačné & bankové údaje
              </h3>
              <div style={{ display: "grid", gap: 8, fontSize: "0.92rem", color: "var(--ink-700)" }}>
                <div>
                  <strong>IČO:</strong> {COMPANY_INFO.ico} · <strong>DIČ:</strong> {COMPANY_INFO.dic}
                </div>
                <div>
                  <strong>IČ DPH:</strong> {COMPANY_INFO.icDph}
                </div>
                <div>{COMPANY_INFO.registry}</div>
                <div style={{ marginTop: 8, paddingTop: 10, borderTop: "1px solid var(--line-light)", display: "flex", alignItems: "center", gap: 8 }}>
                  <Landmark size={16} color="var(--gold-600)" />
                  <span>
                    <strong>IBAN:</strong> {COMPANY_INFO.iban}
                  </span>
                </div>
                <div>
                  <strong>E-shop & GDPR:</strong> {COMPANY_INFO.email} · <strong>Reklamácie:</strong>{" "}
                  {COMPANY_INFO.complaintsEmail}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
