import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { BRAND_STORY, PARTNERS } from "@/data/legal-content";

export const metadata: Metadata = {
  title: "Náš príbeh",
  description:
    "Rodinná firma Čokoláda Koller vznikla v roku 2000. Spoznajte príbeh našej ručnej výroby čokolády v Malinove.",
};

export default function AboutPage() {
  return (
    <StoreShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow eyebrow-light">Rodinná tradícia · {BRAND_STORY.founded}</div>
          <h1 className="page-hero-title">{BRAND_STORY.heading}</h1>
          <p className="page-hero-sub">
            Od fondánových salóniek a ručne maľovaných figúrok až k výnimočným tabuľkovým čokoládam
            z prvotriednych surovín.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-frame">
              <img
                src="/images/editorial/atelier-craftsmanship.jpg"
                alt="Ručná výroba čokolády Koller v Malinove"
              />
            </div>

            <div>
              <div className="eyebrow eyebrow-light">Čokoláda Koller, s. r. o.</div>
              <h2 className="section-title" style={{ color: "var(--ivory-50)", marginBottom: 24 }}>
                Poctivé remeslo bez skratiek
              </h2>
              <div className="story-paragraphs">
                {BRAND_STORY.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="story-signature">{BRAND_STORY.signature}</div>
              <div className="story-founder-role">Zakladateľ · Malinovo</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: 42 }}>
            <div className="eyebrow eyebrow-center">Kde nás nájdete</div>
            <h2 className="section-title">Veria nám aj nasledujúci odberatelia</h2>
            <p className="section-lead" style={{ margin: "12px auto 0" }}>
              Naše čokolády dodávame do poctivých lokálnych potravín a delikates v okolí Bratislavy
              a na strednom Slovensku.
            </p>
          </div>

          <div className="partners-grid" style={{ marginBottom: 48 }}>
            {PARTNERS.map((partner) => (
              <div key={partner.name} className="partner-tile" title={partner.name}>
                <img src={partner.logo} alt={partner.name} />
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/eshop" className="btn btn-gold">
              Objaviť všetky naše čokolády <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
