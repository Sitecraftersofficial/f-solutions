import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    let io: IntersectionObserver | null = null;
    const show = () => {
      el.classList.add("is-visible");
      window.clearTimeout(timer);
      io?.disconnect();
    };
    // If the element is already on/near screen when mounted, show it
    // immediately — never leave visible content blank waiting for an event.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      show();
      return () => window.clearTimeout(timer);
    }
    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) show();
      },
      { threshold: 0.05, rootMargin: "0px 0px 120px 0px" },
    );
    io.observe(el);
    // Safety net: never leave content permanently hidden (e.g. print,
    // headless capture, or environments without reliable intersection events).
    timer = window.setTimeout(show, 1800);
    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
