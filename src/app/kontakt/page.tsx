import React from "react";
import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { ScrollProgressBar } from "@/components/HomeMotion";
import { ContactInteractive } from "@/components/ContactInteractive";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktné údaje a mapa čokoládovne Čokoláda Koller, s. r. o. v Malinove — výroba, obchod a osobný odber.",
};

export default function ContactPage() {
  return (
    <StoreShell>
      <ScrollProgressBar />
      <section className="page-hero contact-hero">
        <div className="container">
          <div className="eyebrow eyebrow-light hero-enter hero-enter-1">Sme tu pre vás</div>
          <h1 className="page-hero-title hero-enter hero-enter-2">Kontakt</h1>
          <p className="page-hero-sub hero-enter hero-enter-3">
            Máte otázku k objednávke, záujem o spoluprácu alebo firemné darčeky? Radi sa s vami
            spojíme priamo z našej dielne v Malinove.
          </p>
        </div>
      </section>

      <ContactInteractive />
    </StoreShell>
  );
}
