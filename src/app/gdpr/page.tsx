import React from "react";
import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { LEGAL_TEXTS } from "@/data/legal-content";

export const metadata: Metadata = {
  title: "Ochrana osobných údajov (GDPR)",
};

export default function GdprPage() {
  return (
    <StoreShell>
      <section className="page-hero" style={{ padding: "52px 0 42px" }}>
        <div className="container">
          <div className="eyebrow eyebrow-light">Ochrana súkromia</div>
          <h1 className="page-hero-title">Ochrana osobných údajov (GDPR)</h1>
        </div>
      </section>
      <section className="section section-tight">
        <div className="container">
          <article className="legal-article">{LEGAL_TEXTS.gdpr}</article>
        </div>
      </section>
    </StoreShell>
  );
}
