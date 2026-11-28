import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, Syringe, ShieldPlus, Wheat, Stethoscope } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { Catalogue } from "@/components/site/Catalogue";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { WaveDivider } from "@/components/site/Story3D";
import { animalsQuery, contentQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";
import agroImg from "@/assets/agrovet.jpg";

const AREAS = [
  {
    icon: Stethoscope,
    t: "Veterinary Medicines",
    d: "Veterinary medicines, animal health treatments and other veterinary pharmaceutical products.",
  },
  {
    icon: Syringe,
    t: "Vaccines & Disease Prevention",
    d: "Veterinary vaccines and farm animal disease prevention and protection products.",
  },
  {
    icon: Wheat,
    t: "Animal Nutrition",
    d: "Animal feed, nutritional supplements, feed-related products and livestock nutrition solutions.",
  },
  {
    icon: ShieldPlus,
    t: "Farm Health Products",
    d: "Poultry and livestock health support products and other Agrovet supplies.",
  },
];
const SERVICES = [
  "Veterinary product supply and distribution",
  "Animal health product support",
  "Poultry and livestock production support",
  "Technical product guidance and customer support",
  "Supply chain solutions for farms and agro-dealers",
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
  const { data: animals = [] } = useCachedData(animalsQuery);
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const animal = searchParams.get("animal") ?? undefined;
  const navigate = useNavigate();
  return (
    <>
      <PageHero
        variant="agro"
        eyebrow="Division"
        title="Agrovet"
        image={c.agrovet_image_url || agroImg}
      >
        {c.agrovet_intro}
      </PageHero>
      <WaveDivider tone="rgba(38,88,60,0.09)" />
      <section className="container-site py-20 md:py-28">
        <SectionHeading eyebrow="Farm animals" title="Supporting livestock production">
          Our Agrovet division focuses on farm animals and livestock.
        </SectionHeading>
        <div className="mt-8 flex-wrap gap-3">
          {animals.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.set("animal", a.id);
                navigate({ pathname: "/agrovet", search: params.toString(), hash: "catalogue" });
              }}
              className={`rounded-full border px-5 py-2 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${animal === a.id ? "border-agro bg-agro text-primary-foreground shadow-md" : "border-border bg-card text-primary-deep hover:border-agro hover:bg-agro-soft"}`}
            >
              {a.name}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
