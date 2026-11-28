import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { HeartPulse, Sprout, ShieldCheck, Handshake, Sparkles, ArrowRight } from "lucide-react";

/* ===== Scroll progress bar (top of page, gradient health->agro) ===== */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

/* ===== Floating 3D orbiting badges hero decoration ===== */
export function OrbitBadges() {
  return (
    <div className="orbit-badges" aria-hidden="true">
      <span className="orbit-badge orbit-badge--1">
        <ShieldCheck className="size-4" /> Quality First
      </span>
      <span className="orbit-badge orbit-badge--2">
        <Handshake className="size-4" /> Trusted Partner
      </span>
      <span className="orbit-badge orbit-badge--3">
        <Sparkles className="size-4" /> Since Kigali
      </span>
    </div>
  );
}

/* ===== 3D rotating prism (CSS cube) — signature piece ===== */
export function Prism3D({ className }: { className?: string }) {
  return (
    <div className={`prism-scene ${className ?? ""}`} aria-hidden="true">
      <div className="prism">
        <div className="prism__face prism__face--front">
          <HeartPulse className="size-10" />
          <span>Human Health</span>
        </div>
        <div className="prism__face prism__face--back">
          <Sprout className="size-10" />
          <span>Agrovet</span>
        </div>
        <div className="prism__face prism__face--right">
          <ShieldCheck className="size-10" />
          <span>Quality</span>
        </div>
        <div className="prism__face prism__face--left">
          <Handshake className="size-10" />
          <span>Partnership</span>
        </div>
        <div className="prism__face prism__face--top">
          <Sparkles className="size-8" />
        </div>
        <div className="prism__face prism__face--bottom">
          <ArrowRight className="size-8" />
        </div>
      </div>
    </div>
  );
}

/* ===== Split flap / ticker heading ===== */
export function TickerWord({ text }: { text: string }) {
  return (
    <span className="ticker-word" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className="ticker-word__ch"
          style={{ animationDelay: `${i * 55}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

/* ===== Wave divider (top of a section, SVG) ===== */
export function WaveDivider({
  flip = false,
  tone = "rgba(37,77,54,0.10)",
}: {
  flip?: boolean;
  tone?: string;
}) {
  return (
    <div className={`wave-divider ${flip ? "wave-divider--flip" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill={tone} />
      </svg>
    </div>
  );
}

/* ===== Parallax layered section: content that shifts subtly on scroll ===== */
export function Parallax({
  children,
  strength = 30,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.transform = `translateY(${(-p * strength).toFixed(1)}px)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [strength]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ===== Page-level accent: picks a tone based on current route ===== */
export function usePageDivision(): "health" | "agro" | "core" {
  const { pathname } = useLocation();
  if (pathname.startsWith("/human-health")) return "health";
  if (pathname.startsWith("/agrovet")) return "agro";
  return "core";
}

/* ===== Animated counter-style big number list ===== */
export function ValueCard({
  index,
  title,
  delay,
}: {
  index: number;
  title: string;
  delay?: number;
}) {
  return (
    <div className="value-3d" style={{ animationDelay: `${delay ?? 0}ms` }}>
      <span className="value-3d__num">{String(index + 1).padStart(2, "0")}</span>
      <p className="value-3d__title">{title}</p>
    </div>
  );
}
