import React from "react";
import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { LEGAL_TEXTS } from "@/data/legal-content";

export const metadata: Metadata = {
  title: "Reklamácie a vrátenie tovaru",
};

export default function ReklamaciePage() {
  return (
    <StoreShell>
      <section className="page-hero" style={{ padding: "52px 0 42px" }}>
        <div className="container">
          <div className="eyebrow eyebrow-light">Starostlivosť o zákazníka</div>
          <h1 className="page-hero-title">Reklamácie a vrátenie tovaru</h1>
        </div>
      </section>
      <section className="section section-tight">
        <div className="container">
          <article className="legal-article">{LEGAL_TEXTS.reklamacie}</article>
        </div>
      </section>
    </StoreShell>
  );
}
