import { useEffect, useRef, useState, type ReactNode } from "react";
import { HeartPulse, Syringe } from "lucide-react";

/* Animated floating gradient orbs — pure CSS, GPU-cheap, unique per page load */
export function OrbField() {
  return (
    <div className="orb-field" aria-hidden="true">
      <span className="orb orb--a" />
      <span className="orb orb--b" />
      <span className="orb orb--c" />
      <span className="orb orb--d" />
    </div>
  );
}

/* Infinite gold marquee ribbon — single row, alternating division icons */
export function MarqueeRibbon({ motto }: { motto?: string }) {
  const line = (motto || "One World. One Health. One Solution.").toUpperCase();
  const items = Array.from({ length: 6 }, () => line);
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-band__row">
        <div className="marquee-band__track">
          {[0, 1].map((k) => (
            <div className="marquee-band__group" key={k}>
              {items.map((t, i) => (
                <span className="marquee-band__item" key={i}>
                  {i % 2 === 0 ? <HeartPulse className="size-4" /> : <Syringe className="size-4" />}
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3D flip stat cards with animated count-up on scroll */
type Stat = { label: string; tone: "health" | "agro" } & (
  { value: number; suffix?: string } | { display: string }
);
const STATS: Stat[] = [
  { value: 3, label: "Integrated divisions", tone: "health" },
  { value: 100, suffix: "%", label: "Regulatory compliance focus", tone: "agro" },
  { display: "Reliable", label: "Supply chain dedication", tone: "health" },
];

function CountUp({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      start();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px 120px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function StatsBand() {
  return (
    <section className="stats-band">
      <div className="container-site">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1200px" }}>
          {STATS.map((s) => (
            <div key={s.label} className="stat-flip">
              <div className="stat-flip__inner">
                <div
                  className={`stat-flip__face stat-flip__face--front stat-flip__face--${s.tone}`}
                >
                  <p className="stat-flip__num">
                    {"value" in s ? <CountUp value={s.value} suffix={s.suffix} /> : s.display}
                  </p>
                  <p className="stat-flip__label">{s.label}</p>
                </div>
                <div className={`stat-flip__face stat-flip__face--back stat-flip__face--${s.tone}`}>
                  <p className="stat-flip__back-text">
                    {s.tone === "health" ? "Human Health" : "Agrovet"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Parallax gold divider with shimmering heading text */
export function GoldDivider({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mobileViewport = window.matchMedia("(max-width: 767px)");
    const onScroll = () => {
      if (mobileViewport.matches) {
        el.style.setProperty("--shift", "0px");
        return;
      }
      const r = el.getBoundingClientRect();
      const p = 1 - (r.top + r.height / 2) / window.innerHeight;
      el.style.setProperty("--shift", `${Math.max(-40, Math.min(40, p * 60))}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mobileViewport.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mobileViewport.removeEventListener("change", onScroll);
    };
  }, []);
  return (
    <div ref={ref} className="gold-divider" aria-hidden={children ? undefined : true}>
      <span className="gold-divider__line" />
      {children ? <span className="gold-divider__text">{children}</span> : null}
      {children ? <span className="gold-divider__line" /> : null}
    </div>
  );
}
