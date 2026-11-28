import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, HeartPulse, Sprout } from "lucide-react";
import hhImg from "@/assets/human-health.jpg";
import heroImg from "@/assets/hero-distribution.jpg";
import agroImg from "@/assets/agrovet.jpg";
import livestockImg from "@/assets/livestock.jpeg";

const HH_SLIDES = [hhImg, heroImg];
const AGRO_SLIDES = [agroImg, livestockImg];

function useInterval(active: boolean, ms: number, fn: () => void) {
  const saved = useRef(fn);
  useEffect(() => {
    saved.current = fn;
  }, [fn]);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => saved.current(), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
}

export function SplitHero({ headline }: { headline?: string }) {
  const [hhIndex, setHhIndex] = useState(0);
  const [agroIndex, setAgroIndex] = useState(0);
  const [hovered, setHovered] = useState<"hh" | "agro" | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useInterval(true, 5200, () => {
    setHhIndex((i) => (i + 1) % HH_SLIDES.length);
    setAgroIndex((i) => (i + 1) % AGRO_SLIDES.length);
  });

  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const panels = [
    {
      key: "hh" as const,
      href: "/human-health",
      label: "Human Health",
      tagline: "Pharmaceuticals, medical devices and diagnostics",
      icon: HeartPulse,
      slides: HH_SLIDES,
      index: hhIndex,
      active: hovered === "hh",
      dimmed: hovered === "agro",
      tone: "var(--health)",
      alt: "Healthcare professional with medical supplies",
    },
    {
      key: "agro" as const,
      href: "/agrovet",
      label: "Agrovet",
      tagline: "Veterinary medicines, vaccines and animal nutrition",
      icon: Sprout,
      slides: AGRO_SLIDES,
      index: agroIndex,
      active: hovered === "agro",
      dimmed: hovered === "hh",
      tone: "var(--agro)",
      alt: "Livestock on a Rwandan farm",
    },
  ];

  return (
    <section ref={sectionRef} className="split-hero" aria-label="F-Solutions divisions">
      <div className={`split-hero__grid ${visible ? "is-visible" : ""}`}>
        {panels.map((p, i) => (
          <Link
            key={p.key}
            to={p.href}
            className={`split-hero__panel ${p.active ? "is-active" : ""} ${p.dimmed ? "is-dimmed" : ""}`}
            onMouseEnter={() => setHovered(p.key)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(p.key)}
            onBlur={() => setHovered(null)}
          >
            {p.slides.map((src, si) => (
              <img
                key={si}
                src={src}
                alt={p.alt}
                loading={si === 0 ? "eager" : "lazy"}
                className={`split-hero__img ${si === p.index ? "is-current" : ""}`}
              />
            ))}
            <div className="split-hero__overlay" />
            <div
              className="split-hero__glow"
              style={{
                background: `radial-gradient(60% 60% at 50% 100%, ${p.tone}, transparent 70%)`,
              }}
            />
            <div className="split-hero__inner">
              <p className="split-hero__eyebrow" style={{ animationDelay: `${i * 0.25 + 0.2}s` }}>
                {p.tagline}
              </p>
              <h1 className="split-hero__title">
                <span className="split-hero__title-word">
                  <p.icon className="split-hero__icon" />
                  {p.label}
                </span>
              </h1>
              <span className="split-hero__rule" />
              <p className="split-hero__tagline">{p.tagline}</p>
              <span className="split-hero__cta">
                Explore {p.label}{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <div className="split-hero__dots">
              {p.slides.map((_, di) => (
                <span key={di} className={di === p.index ? "is-current" : ""} />
              ))}
            </div>
          </Link>
        ))}
      </div>
      <div className="split-hero__center" aria-hidden="true">
        <span>One World · One Health · One Solution</span>
      </div>
    </section>
  );
}
