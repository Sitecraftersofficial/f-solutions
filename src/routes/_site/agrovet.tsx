import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Syringe, Wheat, Stethoscope } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { Catalogue } from "@/components/site/Catalogue";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { WaveDivider } from "@/components/site/Story3D";
import { CONTENT_DEFAULTS, contentQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";
import livestockImg from "@/assets/livestock.jpeg";

const AREAS = [
  {
    icon: Stethoscope,
    t: "Veterinary Medicines",
    d: "Veterinary Medicines and other Veterinary Pharmacuetical Products",
  },
  {
    icon: Syringe,
    t: "Preventives",
    d: "Vaccines and other prevention products",
  },
  {
    icon: Wheat,
    t: "Animal Nutrition",
    d: "Animal feed and Feed-related products.",
  },
];
const SERVICES = [
  "Veterinary product supply and distribution",
  "Poultry, Pig, and livestock feed supply",
  "Poultry and livestock production support",
  "Technical product guidance and customer support",
];
const CUSTOMERS = [
  "Veterinary pharmacies",
  "Agro-dealers",
  "Poultry farms",
  "Livestock farms",
  "Agricultural enterprises",
  "Farmers' cooperatives",
  "Agricultural distributors and institutions",
];

export function AgrovetPage() {
  useSeo(
    "Agrovet Division",
    "Veterinary medicines, vaccines, animal nutrition and farm health products for poultry, cattle, goats, sheep and livestock farms in Rwanda.",
  );
  const { data: c = {} } = useCachedData(contentQuery);
  const heroIntro = c.agrovet_hero_intro || CONTENT_DEFAULTS.agrovet_hero_intro;
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const animal = searchParams.get("animal") ?? undefined;
  return (
    <>
      <PageHero variant="agro" eyebrow="Division" title="Agrovet" image={livestockImg}>
        {heroIntro}
      </PageHero>
      <WaveDivider tone="rgba(38,88,60,0.09)" />
      <section className="container-site py-20 md:py-28">
        <SectionHeading eyebrow="Farm animals" title="Supporting livestock production">
          Quality Veterinary Medicines, Vaccines and Animal Nutritions driving healthy productive
          poultry and livestock farming at a scale
        </SectionHeading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ icon: I, t, d }, idx) => (
            <Reveal key={t} delay={idx * 90}>
              <div className="lux-card group relative h-full overflow-hidden rounded-xl border-t-4 border-t-agro bg-card p-7">
                <span className="absolute -right-10 -top-10 size-28 rounded-full bg-agro/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                <span className="flex size-12 items-center justify-center rounded-xl bg-agro-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <I className="size-7 text-agro" />
                </span>
                <h2 className="relative mt-4 text-lg font-bold text-primary-deep">{t}</h2>
                <p className="relative mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-agro-soft/75 py-20 md:py-24">
        <div className="container-site grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading title="Our services" />
            <ul className="mt-5 space-y-2">
              {SERVICES.map((s, i) => (
                <Reveal key={s} delay={i * 60}>
                  <li className="lux-card flex gap-2 rounded-lg p-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-agro" />
                    {s}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Who we serve" />
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {CUSTOMERS.map((s, i) => (
                <Reveal key={s} delay={i * 50}>
                  <li className="lux-card rounded-md border bg-card px-3 py-3 text-sm transition-transform duration-300 hover:-translate-y-0.5">
                    {s}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="container-site py-20 md:py-28" id="catalogue">
        <SectionHeading eyebrow="Catalogue" title="Agrovet products">
          Filter by category, animal type or brand and request information on any product.
        </SectionHeading>
        <div className="mt-6">
          <Catalogue
            key={`${category}-${animal}`}
            division="agrovet"
            initialCategory={category}
            initialAnimal={animal}
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
