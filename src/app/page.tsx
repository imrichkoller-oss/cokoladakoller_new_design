import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Sparkles, Leaf, PackageCheck, Gift } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/catalog";
import { BRAND_STORY, PARTNERS } from "@/data/legal-content";

export const dynamic = "force-dynamic";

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
      {/* 1. LUXURY HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="/images/editorial/hero-atelier.jpg"
            alt="Ručne vyrábané tabuľkové čokolády Čokoláda Koller s lyofilizovaným ovocím a orechmi"
          />
        </div>
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow eyebrow-light">Rodinná čokoládovňa · Malinovo · Od roku 2000</div>
            <h1 className="hero-title">
              Umenie <em>ručne</em> temperovanej čokolády
            </h1>
            <p className="hero-text">
              Každá tabuľka vzniká ručne v našej rodinnej dielni z výberového kakaa, pravého
              kakaového masla, vanilky Bourbon Madagascar, chrumkavých orechov a voňavého
              lyofilizovaného ovocia.
            </p>
            <div className="hero-actions">
              <Link href="/eshop" className="btn btn-gold">
                Objaviť kolekciu ({allProducts.length}) <ArrowRight size={16} />
              </Link>
              <Link href="/o-nas" className="btn btn-outline-light">
                Náš príbeh
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERITAGE STRIP */}
      <section className="heritage-strip" aria-label="Naše hodnoty">
        <div className="container">
          <div className="heritage-grid">
            <div className="heritage-item">
              <span className="heritage-icon">
                <Sparkles size={19} />
              </span>
              <div>
                <div className="heritage-label">Ručne vyrábaná čokoláda</div>
                <div className="heritage-sub">Poctivá manufaktúra v Malinove</div>
              </div>
            </div>
            <div className="heritage-item">
              <span className="heritage-icon">
                <Leaf size={19} />
              </span>
              <div>
                <div className="heritage-label">Kvalitné suroviny</div>
                <div className="heritage-sub">Min. 70 % kakaa & pravá vanilka</div>
              </div>
            </div>
            <div className="heritage-item">
              <span className="heritage-icon">
                <Award size={19} />
              </span>
              <div>
                <div className="heritage-label">Tradícia od roku 2000</div>
                <div className="heritage-sub">Viac ako 25 rokov skúseností</div>
              </div>
            </div>
            <div className="heritage-item">
              <span className="heritage-icon">
                <PackageCheck size={19} />
              </span>
              <div>
                <div className="heritage-label">Bezpečné doručenie</div>
                <div className="heritage-sub">Osobný odber alebo kuriér po celej SR</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE SIGNATURE COLLECTIONS */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow eyebrow-center">Tri svety chutí</div>
            <h2 className="section-title">Naše signature kolekcie</h2>
            <p className="section-lead" style={{ margin: "14px auto 0" }}>
              Od intenzívnej 70 % horkej čokolády cez zamatovo krémovú mliečnu až po čistú bielu
              čokoládu s vysokým podielom kakaového masla.
            </p>
          </div>

          <div className="collections-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/eshop?kategoria=${cat.slug}`}
                className="collection-card"
                style={{ ["--card-accent" as string]: cat.accent_color }}
              >
                <div>
                  <div className="collection-count">{cat.product_count ?? 0} produktov</div>
                  <h3 className="collection-name">{cat.name}</h3>
                  {cat.subtitle && <div className="collection-sub">{cat.subtitle}</div>}
                  {cat.description && <p className="collection-desc">{cat.description}</p>}
                </div>
                <span className="collection-cta">
                  Preskúmať kolekciu <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED CHOCOLATES */}
      <section className="section">
        <div className="container">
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

          <div className="products-grid">
            {showcaseProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRAND STORY — DARK COCOA EDITORIAL */}
      <section className="section section-dark">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-frame">
              <img
                src="/images/editorial/atelier-craftsmanship.jpg"
                alt="Ručné temperovanie a nalievanie horkej čokolády v dielni Čokoláda Koller"
              />
            </div>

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
          </div>
        </div>
      </section>

      {/* 6. INGREDIENTS SHOWCASE */}
      <section className="ingredients-band">
        <div className="ingredients-grid">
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

          <div className="ingredients-media">
            <img
              src="/images/editorial/cacao-ingredients.jpg"
              alt="Kakaové bôby, vanilka Bourbon Madagascar, lyofilizované maliny a orechy"
            />
          </div>
        </div>
      </section>

      {/* 7. LUXURY GIFT PACKAGING */}
      <section className="section">
        <div className="container">
          <div className="editorial-split reverse">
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

            <div className="editorial-frame editorial-frame-light">
              <img
                src="/images/editorial/gift-packaging.jpg"
                alt="Luxusná tmavá darčeková krabička Čokoláda Koller so zlatou stuhou"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. PARTNERS */}
      <section className="section section-cream section-tight">
        <div className="container">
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

          <div className="partners-grid">
            {PARTNERS.map((partner) => (
              <div key={partner.name} className="partner-tile" title={partner.name}>
                <img src={partner.logo} alt={partner.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
