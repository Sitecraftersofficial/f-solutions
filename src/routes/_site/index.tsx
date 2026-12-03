import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Handshake,
  Layers,
  Users,
  FileCheck2,
  Boxes,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/PageHero";
import { SplitHero } from "@/components/site/SplitHero";
import { TiltCard } from "@/components/site/TiltCard";
import { Reveal } from "@/components/site/Reveal";
import { OrbField, MarqueeRibbon, StatsBand, GoldDivider } from "@/components/site/HomeVisuals";
import { CtaBand } from "@/components/site/CtaBand";
import { PartnerWall } from "@/components/site/PartnerGrid";
import { ProductCard } from "@/components/site/ProductCard";
import { categoriesQuery, contentQuery, productsQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";
import heroImg from "@/assets/hero-distribution.jpg";
import hhImg from "@/assets/human-health.jpg";
import agroImg from "@/assets/agrovet.jpg";
import livestockImg from "@/assets/livestock.jpeg";

const WHY = [
  { icon: Layers, t: "Expertise across Human Health and Agrovet" },
  { icon: ShieldCheck, t: "Commitment to quality and compliance" },
  { icon: Truck, t: "Reliable supply chain approach" },
  { icon: Boxes, t: "Market-driven product portfolio" },
  { icon: Handshake, t: "Strong partnership orientation" },
  { icon: Users, t: "Focus on long-term customer relationships" },
];

const APPROACH = [
  "Structured procurement and inventory management",
  "Regulatory adherence",
  "Reliable and efficient logistics",
  "Long-term relationships with manufacturers and customers",
  "Product sourcing and market access",
  "Responsible distribution practices",
];

export function HomePage() {
  useSeo(
    "Reliable Healthcare & Agrovet Supply Solutions in Rwanda",
    "F-Solutions Ltd imports and distributes pharmaceuticals, medical devices, diagnostics and veterinary products in Rwanda. One World. One Health. One Solution.",
  );
  const { data: c = {} } = useCachedData(contentQuery);
  const { data: cats = [] } = useCachedData(categoriesQuery);
  const { data: products = [] } = useCachedData(productsQuery());
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <SplitHero headline={c.hero_headline} />

      <div className="h-8 md:h-12" />
      <MarqueeRibbon motto={c.motto} />
      <div className="h-8 md:h-12" />

      <section className="lux-section container-site relative overflow-hidden py-20 md:py-28">
        <OrbField />
        <div className="relative">
          <SectionHeading eyebrow="Who we are" title="Integrated healthcare and Agrovet supply">
            {c.company_intro}
          </SectionHeading>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {[
            {
              to: "/human-health" as const,
              title: "Human Health",
              img: c.human_health_image_url || hhImg,
              alt: "Laboratory technician using a glucose monitoring device",
              text: c.human_health_intro,
              tone: "border-t-health",
              cta: "Explore Human Health",
            },
            {
              to: "/agrovet" as const,
              title: "Agrovet",
              img: c.agrovet_image_url || livestockImg,
              alt: "Cattle, goats, sheep and poultry on a Rwandan farm",
              text: c.agrovet_intro,
              tone: "border-t-agro",
              cta: "Explore Agrovet",
            },
          ].map((d, i) => (
            <Reveal key={d.to} delay={i * 120}>
              <TiltCard>
                <Link
                  to={d.to}
                  className={`group block overflow-hidden rounded-xl border border-border border-t-4 ${d.tone} bg-card shadow-card`}
                >
                  <div className="aspect-[1.75/1] overflow-hidden">
                    <img
                      src={d.img}
                      alt={d.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 md:p-8">
                    <h3 className="text-3xl font-semibold text-primary-deep">{d.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{d.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1 font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1">
                      {d.cta} <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <StatsBand />

      <section className="bg-muted/70 py-20 md:py-28">
        <div className="container-site">
          <div>
            <SectionHeading eyebrow="Product categories" title="What we supply">
              Browse by division, then filter the full catalogue on the division pages.
            </SectionHeading>
          </div>
          <div className="cat-rail mt-10">
            <div className="cat-rail__line" aria-hidden="true" />
            {cats.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 60}>
                <Link
                  to={`${cat.division === "agrovet" ? "/agrovet" : "/human-health"}?category=${encodeURIComponent(cat.id)}`}
                  className="cat-pill group"
                >
                  <span
                    className={`cat-pill__node ${cat.division === "agrovet" ? "cat-pill__node--agro" : "cat-pill__node--health"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="cat-pill__division">
                    {cat.division === "agrovet" ? "Agrovet" : "Human Health"}
                  </span>
                  <span className="cat-pill__name">{cat.name}</span>
                  <span className="cat-pill__desc">{cat.description}</span>
                  <ArrowRight className="cat-pill__arrow" />
                </Link>
              </Reveal>
            ))}
          </div>
          {featured.length > 0 && (
            <div className="mt-14">
              <h3 className="text-xl font-bold text-primary-deep">Featured products</h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <GoldDivider>One World · One Health · One Solution</GoldDivider>

      <section className="partners-band py-20 md:py-28">
        <div className="container-site">
          <div>
            <SectionHeading eyebrow="Our partners" title="Working with trusted partners">
              We work alongside healthcare organizations and established manufacturers to bring
              quality health and animal health products to Rwanda.
            </SectionHeading>
          </div>
          <PartnerWall />
        </div>
      </section>

      <section className="why-band py-20 md:py-28">
        <div className="container-site">
          <div className="why-band__head">
            <SectionHeading eyebrow="Why F-Solutions" title="Why choose F-Solutions">
              One partner across two divisions, built around compliance and reliable supply.
            </SectionHeading>
          </div>
          <div className="why-band__grid">
            {WHY.map(({ icon: I, t }, i) => (
              <Reveal key={t} delay={i * 70}>
                <div className="why-band__item group">
                  <span className="why-band__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="why-band__icon">
                    <I />
                  </span>
                  <p className="why-band__text">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site grid gap-14 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Quality & compliance"
            title="Quality at the centre of our supply chain"
          >
            {c.quality_intro}
          </SectionHeading>
          <ul className="mt-6 space-y-2 text-sm">
            {[
              "Rwanda Food and Drugs Authority requirements",
              "Good Distribution Practices (GDP)",
              "Product traceability and documentation",
              "Responsible sourcing and distribution",
            ].map((x) => (
              <li key={x} className="flex gap-2">
                <FileCheck2 className="size-4 shrink-0 text-primary" />
                {x}
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-6">
            <Link to="/quality">Our quality commitment</Link>
          </Button>
        </div>
        <div>
          <SectionHeading eyebrow="Our approach" title="How we operate">
            Based in Kigali, serving Rwanda, with a growth ambition across East Africa.
          </SectionHeading>
          <ol className="mt-6 grid gap-3">
            {APPROACH.map((a, i) => (
              <li key={a} className="flex items-center gap-3 rounded-md border border-border p-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                {a}
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="size-4 text-primary" />
            Customer-focused supply solutions for human and animal health.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
