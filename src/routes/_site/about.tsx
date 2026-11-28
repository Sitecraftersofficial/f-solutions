import { Eye, Target, CheckCircle2 } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Prism3D, ValueCard, Parallax, WaveDivider } from "@/components/site/Story3D";
import { Reveal } from "@/components/site/Reveal";
import { TeamSection } from "@/components/site/TeamSection";
import { contentQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";
import heroImg from "@/assets/hero-distribution.jpg";

const WHY = [
  "Expertise across Human Health and Agrovet",
  "Commitment to quality and compliance",
  "Reliable supply chain approach",
  "Market-driven product portfolio",
  "Strong partnership orientation",
  "Focus on long-term customer relationships",
  "Commitment to growth and innovation",
];

export function AboutPage() {
  useSeo(
    "About Us",
    "F-Solutions Ltd is a Kigali-based importer and distributor of pharmaceuticals, medical devices and veterinary products. Our vision, mission and values.",
  );
  const { data: c = {} } = useCachedData(contentQuery);
  const values = (c.core_values ?? "")
    .split("\n")
    .map((v) => v.trim())
    .filter(Boolean);
  return (
    <>
      <PageHero variant="about" eyebrow="About F-Solutions" title="Who we are" image={heroImg}>
        {c.motto}
      </PageHero>
      <WaveDivider />

      <section className="container-site py-14 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="max-w-3xl text-lg leading-relaxed text-foreground/85">{c.about_who}</p>
          </div>
          <Reveal>
            <Prism3D />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal delay={80}>
            <div className="group relative overflow-hidden rounded-2xl bg-secondary p-8 shadow-card transition-transform duration-300 hover:-translate-y-1">
              <span className="absolute -right-8 -top-8 size-32 rounded-full bg-health/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <Eye className="relative size-9 text-health" />
              <h2 className="relative mt-4 font-display text-2xl font-bold text-primary-deep">
                Our Vision
              </h2>
              <p className="relative mt-2 text-foreground/80">{c.vision}</p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="group relative overflow-hidden rounded-2xl bg-primary-deep p-8 text-primary-foreground shadow-card transition-transform duration-300 hover:-translate-y-1">
              <span className="absolute -right-8 -top-8 size-32 rounded-full bg-agro/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <Target className="relative size-9 text-sidebar-primary" />
              <h2 className="relative mt-4 font-display text-2xl font-bold">Our Mission</h2>
              <p className="relative mt-2 text-primary-foreground/85">{c.mission}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-muted py-16 md:py-24">
        <WaveDivider tone="rgba(38,88,60,0.07)" />
        <div className="container-site">
          <SectionHeading eyebrow="What guides us" title="Our core values" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <ValueCard key={v} index={i} title={v} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <Parallax strength={18}>
          <SectionHeading title="Why choose F-Solutions?" />
        </Parallax>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {WHY.map((w, i) => (
            <Reveal key={w} delay={i * 60}>
              <li className="lux-card flex gap-2 rounded-xl p-4">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>{w}</span>
              </li>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-muted-foreground">
          F-Solutions is based in Kigali, Rwanda, with Rwanda as its primary market and an ambition
          to grow across East Africa.
        </p>
      </section>
      <TeamSection />
      <CtaBand />
    </>
  );
}
