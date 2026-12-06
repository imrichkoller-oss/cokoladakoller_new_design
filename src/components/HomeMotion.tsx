"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Tenká zlatá linka priebehu skrolovania priamo pod hlavičkou.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="scroll-progress-track no-print" aria-hidden="true">
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}

/**
 * Hero vrstva: jemný scroll parallax na pozadí + pomaly sa vznášajúce teplé zlaté prachové iskierky.
 */
export function HeroBackdropMotion({
  imageSrc,
  imageAlt,
}: {
  imageSrc: string;
  imageAlt: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Jemný parallax pri skrolovaní
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (!imgRef.current) return;
      const y = Math.min(window.scrollY, 900);
      imgRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(${
        1.04 + y * 0.00008
      })`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Jemné zlaté iskierky v teplom svetle nad čokoládou (žiadna mriežka, čistá organická atmosféra)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (reduced || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -999, y: -999 };

    interface Fleck {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
      speed: number;
    }

    const flecks: Fleck[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (flecks.length === 0) {
        const count = width < 640 ? 16 : 30;
        for (let i = 0; i < count; i++) {
          flecks.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.9 + Math.random() * 2.1,
            vx: (Math.random() - 0.5) * 0.16,
            vy: -0.14 - Math.random() * 0.24,
            alpha: 0.18 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            speed: 0.008 + Math.random() * 0.015,
          });
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    resize();
    window.addEventListener("resize", resize);
    const heroEl = canvas.closest(".hero");
    heroEl?.addEventListener("mousemove", onMouseMove as EventListener);
    heroEl?.addEventListener("mouseleave", onMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flecks) {
        f.phase += f.speed;
        f.x += f.vx + Math.sin(f.phase) * 0.12;
        f.y += f.vy;

        // Jemný odklon od kurzora myši
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 110) {
          const push = (110 - dist) / 110;
          f.x += (dx / dist) * push * 0.55;
          f.y += (dy / dist) * push * 0.55;
        }

        if (f.y < -12) {
          f.y = height + 12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(f.phase * 1.4);
        const a = f.alpha * twinkle;

        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3.2);
        grad.addColorStop(0, `rgba(240, 214, 162, ${a})`);
        grad.addColorStop(0.5, `rgba(209, 175, 116, ${a * 0.45})`);
        grad.addColorStop(1, "rgba(209, 175, 116, 0)");

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, f.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      heroEl?.removeEventListener("mousemove", onMouseMove as EventListener);
      heroEl?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div className="hero-bg hero-ken-burns">
        <img ref={imgRef} src={imageSrc} alt={imageAlt} />
      </div>
      <canvas ref={canvasRef} className="hero-dust-canvas" aria-hidden="true" />
    </>
  );
}

/**
 * Plynulé odhalenie sekcie alebo prvku pri skrolovaní (IntersectionObserver).
 */
export function ScrollReveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: "up" | "scale" | "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Kolekčná karta s teplým zlatým odleskom sledujúcim kurzor myši.
 */
export function SpotlightCollectionCard({
  href,
  accentColor,
  count,
  name,
  subtitle,
  description,
}: {
  href: string;
  accentColor: string;
  count: number;
  name: string;
  subtitle?: string | null;
  description?: string | null;
}) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <Link
      ref={cardRef}
      href={href}
      className="collection-card collection-spotlight"
      style={{ ["--card-accent" as string]: accentColor }}
      onMouseMove={handleMove}
    >
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="collection-count">{count} produktov</div>
        <h3 className="collection-name">{name}</h3>
        {subtitle && <div className="collection-sub">{subtitle}</div>}
        {description && <p className="collection-desc">{description}</p>}
      </div>
      <span className="collection-cta" style={{ position: "relative", zIndex: 1 }}>
        Preskúmať kolekciu <ArrowRight size={15} className="cta-arrow" />
      </span>
    </Link>
  );
}
