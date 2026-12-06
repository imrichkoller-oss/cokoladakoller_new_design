"use client";

import React, { useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  Landmark,
  Copy,
  Check,
  Navigation,
  Sparkles,
  Clock,
} from "lucide-react";
import { ScrollReveal } from "@/components/HomeMotion";
import { COMPANY_INFO } from "@/data/legal-content";

function ContactDepartmentCard({
  department,
  person,
  phone,
  email,
}: {
  department: string;
  person: string;
  phone: string;
  email: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const copyValue = (key: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div
      ref={cardRef}
      className="contact-card-luxury"
      onMouseMove={handleMove}
    >
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="eyebrow">{department}</div>
        <h2 className="font-serif" style={{ fontSize: "1.85rem", marginBottom: 18 }}>
          {person}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.94rem" }}>
          <div className="contact-action-row">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="contact-link"
            >
              <span className="contact-icon-ring">
                <Phone size={15} />
              </span>
              <span>{phone}</span>
            </a>
            <button
              type="button"
              className="copy-mini-btn"
              onClick={() => copyValue("phone", phone)}
              title="Skopírovať telefón"
              aria-label={`Skopírovať telefón ${phone}`}
            >
              {copied === "phone" ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>

          <div className="contact-action-row">
            <a href={`mailto:${email}`} className="contact-link">
              <span className="contact-icon-ring">
                <Mail size={15} />
              </span>
              <span>{email}</span>
            </a>
            <button
              type="button"
              className="copy-mini-btn"
              onClick={() => copyValue("email", email)}
              title="Skopírovať e-mail"
              aria-label={`Skopírovať e-mail ${email}`}
            >
              {copied === "email" ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactInteractive() {
  const [mapStyle, setMapStyle] = useState<"atelier" | "classic">("atelier");
  const [ibanCopied, setIbanCopied] = useState(false);

  const mapsQuery = encodeURIComponent(
    `${COMPANY_INFO.street}, ${COMPANY_INFO.zip} ${COMPANY_INFO.city}, ${COMPANY_INFO.country}`
  );
  const embedSrc = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  const copyIban = () => {
    navigator.clipboard?.writeText(COMPANY_INFO.iban);
    setIbanCopied(true);
    setTimeout(() => setIbanCopied(false), 1800);
  };

  return (
    <>
      {/* 1. ODDELENIA S HOVER SPOTLIGHTOM */}
      <section className="section section-tight">
        <div className="container">
          <div className="collections-grid" style={{ marginBottom: 42 }}>
            {COMPANY_INFO.contacts.map((c, idx) => (
              <ScrollReveal key={c.department} delay={idx * 110}>
                <ContactDepartmentCard
                  department={c.department}
                  person={c.person}
                  phone={c.phone}
                  email={c.email}
                />
              </ScrollReveal>
            ))}
          </div>

          <div className="form-grid" style={{ gap: 28 }}>
            <ScrollReveal variant="left">
              <div className="panel-card contact-info-card" style={{ marginBottom: 0, height: "100%" }}>
                <h3
                  className="font-serif"
                  style={{
                    fontSize: "1.75rem",
                    marginBottom: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <MapPin size={20} color="var(--gold-600)" /> Sídlo a osobný odber
                </h3>
                <p style={{ margin: "0 0 8px", fontWeight: 600, fontSize: "1.02rem" }}>
                  {COMPANY_INFO.name}
                </p>
                <p style={{ margin: "0 0 16px", color: "var(--ink-700)" }}>
                  {COMPANY_INFO.street}
                  <br />
                  {COMPANY_INFO.zip} {COMPANY_INFO.city}
                  <br />
                  {COMPANY_INFO.country}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    padding: "12px 14px",
                    background: "var(--ivory-100)",
                    borderLeft: "2px solid var(--gold-500)",
                    fontSize: "0.86rem",
                    color: "var(--ink-700)",
                  }}
                >
                  <Clock size={16} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Osobný odber v čokoládovni v Malinove je možný po potvrdení pripravenia vašej
                    objednávky e-mailom alebo telefonicky.
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={110}>
              <div className="panel-card contact-info-card" style={{ marginBottom: 0, height: "100%" }}>
                <h3
                  className="font-serif"
                  style={{
                    fontSize: "1.75rem",
                    marginBottom: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Building2 size={20} color="var(--gold-600)" /> Fakturačné & bankové údaje
                </h3>
                <div style={{ display: "grid", gap: 9, fontSize: "0.92rem", color: "var(--ink-700)" }}>
                  <div>
                    <strong>IČO:</strong> {COMPANY_INFO.ico} · <strong>DIČ:</strong> {COMPANY_INFO.dic}
                  </div>
                  <div>
                    <strong>IČ DPH:</strong> {COMPANY_INFO.icDph}{" "}
                    <span style={{ color: "var(--ink-500)", fontSize: "0.82rem" }}>(Platca DPH 23 %)</span>
                  </div>
                  <div>{COMPANY_INFO.registry}</div>
                  <div
                    style={{
                      marginTop: 8,
                      paddingTop: 12,
                      borderTop: "1px solid var(--line-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      flexWrap: "wrap",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <Landmark size={16} color="var(--gold-600)" />
                      <span>
                        <strong>IBAN:</strong> {COMPANY_INFO.iban}
                      </span>
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      style={{ padding: "6px 12px", fontSize: "0.72rem" }}
                      onClick={copyIban}
                    >
                      {ibanCopied ? (
                        <>
                          <Check size={13} /> Skopírované
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Kopírovať IBAN
                        </>
                      )}
                    </button>
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--ink-500)" }}>
                    <strong>E-shop & GDPR:</strong> {COMPANY_INFO.email} ·{" "}
                    <strong>Reklamácie:</strong> {COMPANY_INFO.complaintsEmail}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. LUXUSNÁ INTERAKTÍVNA MAPA ČOKOLÁDOVNE */}
      <section className="section section-dark section-tight">
        <div className="container">
          <ScrollReveal>
            <div className="section-header" style={{ marginBottom: 32 }}>
              <div>
                <div className="eyebrow eyebrow-light">Kde vzniká naša čokoláda</div>
                <h2 className="section-title" style={{ color: "var(--ivory-50)" }}>
                  Čokoládovňa v Malinove
                </h2>
                <p className="section-lead">
                  Len pár minút od Bratislavy — zastavte sa po svoju objednávku osobne na adrese{" "}
                  <strong style={{ color: "var(--gold-300)" }}>
                    {COMPANY_INFO.street}, {COMPANY_INFO.zip} {COMPANY_INFO.city}
                  </strong>
                  .
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <div className="map-mode-switch" role="group" aria-label="Vzhľad mapy">
                  <button
                    type="button"
                    className={`map-mode-btn ${mapStyle === "atelier" ? "active" : ""}`}
                    onClick={() => setMapStyle("atelier")}
                  >
                    <Sparkles size={13} /> Zlatý ateliér
                  </button>
                  <button
                    type="button"
                    className={`map-mode-btn ${mapStyle === "classic" ? "active" : ""}`}
                    onClick={() => setMapStyle("classic")}
                  >
                    Klasická
                  </button>
                </div>

                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  <Navigation size={14} /> Navigovať
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale" delay={100}>
            <div className="luxury-map-frame">
              <div className={`luxury-map-viewport ${mapStyle === "atelier" ? "mode-atelier" : "mode-classic"}`}>
                <iframe
                  title="Mapa — Čokoláda Koller, Školská 125/3, Malinovo"
                  src={embedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="luxury-map-vignette" aria-hidden="true" />
              </div>

              <div className="luxury-map-card">
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span className="map-beacon" aria-hidden="true">
                    <span className="map-beacon-ring" />
                    <span className="map-beacon-core" />
                  </span>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--gold-300)",
                      fontWeight: 600,
                    }}
                  >
                    Výroba & osobný odber
                  </span>
                </div>
                <div
                  className="font-serif"
                  style={{ fontSize: "1.45rem", color: "var(--ivory-50)", marginBottom: 4 }}
                >
                  {COMPANY_INFO.brandName}
                </div>
                <div style={{ fontSize: "0.86rem", color: "rgba(250, 246, 240, 0.76)", marginBottom: 14 }}>
                  {COMPANY_INFO.street}, {COMPANY_INFO.zip} {COMPANY_INFO.city}
                </div>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.76rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--gold-300)",
                    fontWeight: 600,
                  }}
                >
                  Otvoriť v Google Maps <Navigation size={13} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
