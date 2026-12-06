import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Sparkles, Leaf, PackageCheck, Gift } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import {
  HeroBackdropMotion,
  ScrollProgressBar,
  ScrollReveal,
  SpotlightCollectionCard,
} from "@/components/HomeMotion";
import { getCategories, getProducts } from "@/lib/catalog";
import { BRAND_STORY, PARTNERS } from "@/data/legal-content";

export const dynamic = "force-dynamic";

const MARQUEE_PHRASES = [
  "Ručne temperovaná čokoláda",
  "Malinovo od roku 2000",
  "Min. 70 % kakaa",
  "Vanilka Bourbon Madagascar",
  "Lyofilizované ovocie",
  "Výberové celé orechy",
];

export default async function HomePage() {
  const [categories, featuredProducts, allProducts] = await Promise.all([
    getCategories(),
    getProducts({ featuredOnly: true }),
    getProducts(),
  ]);

  const showcaseProducts =
    featuredProducts.length >= 4 ? featuredProducts.slice(0, 8) : allProducts.slice(0, 8);

  return (
    <StoreShell>
      <ScrollProgressBar />

      {/* 1. LUXURY HERO WITH PARALLAX, KEN BURNS & GOLDEN ATMOSPHERE */}
      <section className="hero">
        <HeroBackdropMotion
          imageSrc="/images/editorial/hero-atelier.jpg"
          imageAlt="Ručne vyrábané tabuľkové čokolády Čokoláda Koller s lyofilizovaným ovocím a orechmi"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow eyebrow-light hero-enter hero-enter-1">
              Rodinná čokoládovňa · Malinovo · Od roku 2000
            </div>
            <h1 className="hero-title hero-enter hero-enter-2">
              Umenie <em>ručne</em> temperovanej čokolády
            </h1>
            <p className="hero-text hero-enter hero-enter-3">
              Každá tabuľka vzniká ručne v našej rodinnej dielni z výberového kakaa, pravého
              kakaového masla, vanilky Bourbon Madagascar, chrumkavých orechov a voňavého
              lyofilizovaného ovocia.
            </p>
            <div className="hero-actions hero-enter hero-enter-4">
              <Link href="/eshop" className="btn btn-gold">
                Objaviť kolekciu ({allProducts.length}) <ArrowRight size={16} />
              </Link>
              <Link href="/o-nas" className="btn btn-outline-light">
                Náš príbeh
              </Link>
            </div>
          </div>
        </div>

        <a href="#kolekcie" className="hero-scroll-cue" aria-label="Prejsť na kolekcie">
          <span>Objavte viac</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
      </section>

      {/* 2. ATELIER MARQUEE — PLYNULÝ ZLATÝ PÁS */}
      <div className="atelier-marquee" aria-hidden="true">
        <div className="atelier-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="atelier-marquee-group">
              {MARQUEE_PHRASES.map((phrase, idx) => (
                <span key={`${dup}-${idx}`} className="atelier-marquee-item">
                  <span>{phrase}</span>
                  <span className="atelier-marquee-dot">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. HERITAGE STRIP */}
      <section className="heritage-strip" aria-label="Naše hodnoty">
        <div className="container">
          <div className="heritage-grid">
            <ScrollReveal delay={0}>
              <div className="heritage-item">
                <span className="heritage-icon">
                  <Sparkles size={19} />
                </span>
                <div>
                  <div className="heritage-label">Ručne vyrábaná čokoláda</div>
                  <div className="heritage-sub">Poctivá manufaktúra v Malinove</div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={90}>
              <div className="heritage-item">
                <span className="heritage-icon">
                  <Leaf size={19} />
                </span>
                <div>
                  <div className="heritage-label">Kvalitné suroviny</div>
                  <div className="heritage-sub">Min. 70 % kakaa & pravá vanilka</div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <div className="heritage-item">
                <span className="heritage-icon">
                  <Award size={19} />
                </span>
                <div>
                  <div className="heritage-label">Tradícia od roku 2000</div>
                  <div className="heritage-sub">Viac ako 25 rokov skúseností</div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={270}>
              <div className="heritage-item">
                <span className="heritage-icon">
                  <PackageCheck size={19} />
                </span>
                <div>
                  <div className="heritage-label">Bezpečné doručenie</div>
                  <div className="heritage-sub">Osobný odber alebo kuriér po celej SR</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. THREE SIGNATURE COLLECTIONS WITH GOLD SPOTLIGHT */}
      <section id="kolekcie" className="section section-cream">
        <div className="container">
          <ScrollReveal>
            <div className="section-header-center">
              <div className="eyebrow eyebrow-center">Tri svety chutí</div>
              <h2 className="section-title">Naše signature kolekcie</h2>
              <p className="section-lead" style={{ margin: "14px auto 0" }}>
                Od intenzívnej 70 % horkej čokolády cez zamatovo krémovú mliečnu až po čistú bielu
                čokoládu s vysokým podielom kakaového masla.
              </p>
            </div>
          </ScrollReveal>

          <div className="collections-grid">
            {categories.map((cat, idx) => (
              <ScrollReveal key={cat.id} delay={idx * 120}>
                <SpotlightCollectionCard
                  href={`/eshop?kategoria=${cat.slug}`}
                  accentColor={cat.accent_color}
                  count={cat.product_count ?? 0}
                  name={cat.name}
                  subtitle={cat.subtitle}
                  description={cat.description}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED CHOCOLATES */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <div>
                <div className="eyebrow">Výber majstra čokolatiéra</div>
                <h2 className="section-title">Z našich produktov vyberáme</h2>
                <p className="section-lead">
                  Najobľúbenejšie ručne zdobené tabuľky z našej dielne — každá s unikátnou kombináciou
                  ovocia, orechov a korenia.
                </p>
              </div>
              <Link href="/eshop" className="btn btn-outline-dark">
                Pozrite celú ponuku čokolád <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="products-grid">
            {showcaseProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delay={(idx % 4) * 85}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BRAND STORY — DARK COCOA EDITORIAL */}
      <section className="section section-dark">
        <div className="container">
          <div className="editorial-split">
            <ScrollReveal variant="left">
              <div className="editorial-frame">
                <img
                  src="/images/editorial/atelier-craftsmanship.jpg"
                  alt="Ručné temperovanie a nalievanie horkej čokolády v dielni Čokoláda Koller"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={120}>
              <div>
                <div className="eyebrow eyebrow-light">{BRAND_STORY.founded}</div>
                <h2 className="section-title" style={{ color: "var(--ivory-50)", marginBottom: 24 }}>
                  {BRAND_STORY.heading}
                </h2>
                <div className="story-paragraphs">
                  {BRAND_STORY.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="story-signature">{BRAND_STORY.signature}</div>
                <div className="story-founder-role">Zakladateľ · Čokoláda Koller, s. r. o.</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. INGREDIENTS SHOWCASE */}
      <section className="ingredients-band">
        <div className="ingredients-grid">
          <ScrollReveal variant="up">
            <div className="ingredients-copy">
              <div className="eyebrow eyebrow-light">Poctivé zloženie bez kompromisov</div>
              <h2 className="section-title" style={{ color: "var(--ivory-50)", marginBottom: 16 }}>
                Čistota surovín v každom kúsku
              </h2>
              <p className="section-lead" style={{ color: "rgba(250, 246, 240, 0.76)" }}>
                Kvalitu čokolády spoznáte hneď pri prvom zlome a rozplynutí na jazyku. Pracujeme výlučne
                so starostlivo vybraným kakaovým maslom, prírodným ovocím sušeným mrazom a celými
                plodmi.
              </p>
              <div className="ingredients-list">
                <div className="ingredient-point">
                  <h4>Min. 70 % kakaa</h4>
                  <p>Hlboký kakaový profil našich horkých tabuliek bez trpkej dochuti.</p>
                </div>
                <div className="ingredient-point">
                  <h4>Vanilka Bourbon Madagascar</h4>
                  <p>Prírodný vanilkový extrakt zvýrazňujúci ušľachtilú arómu kakaa.</p>
                </div>
                <div className="ingredient-point">
                  <h4>Lyofilizované ovocie</h4>
                  <p>Jahody, maliny, ríbezle aj limetka plné prirodzenej farby a sviežosti.</p>
                </div>
                <div className="ingredient-point">
                  <h4>Výberové orechy</h4>
                  <p>Celé mandle, lieskové orechy, pekanové orechy a krémové kešu.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="ingredients-media">
            <img
              src="/images/editorial/cacao-ingredients.jpg"
              alt="Kakaové bôby, vanilka Bourbon Madagascar, lyofilizované maliny a orechy"
            />
          </div>
        </div>
      </section>

      {/* 8. LUXURY GIFT PACKAGING */}
      <section className="section">
        <div className="container">
          <div className="editorial-split reverse">
            <ScrollReveal variant="left">
              <div>
                <div className="eyebrow">Darček, ktorý očarí</div>
                <h2 className="section-title" style={{ marginBottom: 20 }}>
                  Luxusné darčekové balenie s venovaním
                </h2>
                <p style={{ color: "var(--ink-700)", fontSize: "1.02rem", lineHeight: 1.8, marginBottom: 18 }}>
                  Či už hľadáte výnimočnú pozornosť pre blízkych alebo reprezentatívny firemný darček,
                  vaše vybrané čokolády vám radi zabalíme do elegantnej tmavohnedej krabičky previazanej
                  zlatou saténovou stuhou — vrátane kartičky s vaším osobným odkazom.
                </p>
                <p style={{ color: "var(--ink-500)", fontSize: "0.94rem", marginBottom: 30 }}>
                  Darčekové balenie si jednoducho zvolíte jedným kliknutím priamo v košíku alebo v
                  pokladni. V ponuke máme aj tabuľky priamo v darčekových krabičkách.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link href="/eshop" className="btn btn-dark">
                    <Gift size={16} /> Vybrať darčekové čokolády
                  </Link>
                  <Link href="/kontakt" className="btn btn-outline-dark">
                    Firemné objednávky
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={120}>
              <div className="editorial-frame editorial-frame-light">
                <img
                  src="/images/editorial/gift-packaging.jpg"
                  alt="Luxusná tmavá darčeková krabička Čokoláda Koller so zlatou stuhou"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 9. PARTNERS — PLYNULÝ NEKONEČNÝ PÁS */}
      <section className="section section-cream section-tight">
        <div className="container">
          <ScrollReveal>
            <div className="section-header-center" style={{ marginBottom: 40 }}>
              <div className="eyebrow eyebrow-center">Naši partneri</div>
              <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
                Veria nám aj nasledujúci odberatelia
              </h2>
              <p className="section-lead" style={{ margin: "12px auto 0" }}>
                Naše čokolády nájdete vo vybraných lokálnych a farmárskych obchodíkoch v okolí
                Bratislavy a na strednom Slovensku.
              </p>
            </div>
          </ScrollReveal>

          <div className="partners-marquee" aria-label="Naši odberatelia">
            <div className="partners-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="partners-marquee-group">
                  {PARTNERS.map((partner) => (
                    <div key={`${dup}-${partner.name}`} className="partner-tile" title={partner.name}>
                      <img src={partner.logo} alt={partner.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
