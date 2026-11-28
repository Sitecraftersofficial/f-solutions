import { FileText, ShieldCheck } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { WaveDivider, Prism3D } from "@/components/site/Story3D";
import { complianceDocsQuery, contentQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";

const PILLARS = [
  {
    t: "Rwanda Food and Drugs Authority requirements",
    d: "We are committed to working in line with the requirements of the Rwanda FDA for the products we import and distribute.",
  },
  {
    t: "Good Distribution Practices (GDP)",
    d: "Storage, handling and transport practices designed to protect product quality across the supply chain.",
  },
  {
    t: "Good Manufacturing Practices (GMP)",
    d: "Sourcing from manufacturers whose processes follow GMP, where applicable to the relevant supply chain.",
  },
  {
    t: "Relevant ISO standards",
    d: "Valuing internationally recognised quality and management standards among our suppliers and partners.",
  },
  {
    t: "Approved dossiers and documentation",
    d: "Maintaining product dossiers and documentation required for market access.",
  },
  {
    t: "Product traceability",
    d: "Tracking products through procurement, storage and distribution.",
  },
  {
    t: "Quality assurance",
    d: "Checks and controls focused on safe, effective products reaching our customers.",
  },
  {
    t: "Responsible sourcing and distribution",
    d: "Working with trusted manufacturers and distributing responsibly.",
  },
];

export function QualityPage() {
  useSeo(
    "Quality & Compliance",
    "Our commitment to Rwanda FDA requirements, Good Distribution Practices, product traceability and responsible sourcing.",
  );
  const { data: c = {} } = useCachedData(contentQuery);
  const { data: docs = [] } = useCachedData(complianceDocsQuery);
  return (
    <>
      <PageHero variant="quality" eyebrow="Our commitment" title="Quality & Compliance">
        {c.quality_intro}
      </PageHero>
      <WaveDivider />

      <section className="container-site py-16 md:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.t} delay={i * 70}>
              <div className="lux-card group relative h-full overflow-hidden rounded-xl p-6">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-health via-accent to-agro transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 transition-transform duration-500 group-hover:rotate-[360deg]">
                  <ShieldCheck className="size-6 text-primary" />
                </span>
                <h2 className="mt-4 font-semibold text-primary-deep">{p.t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 hidden justify-center lg:flex">
          <Prism3D />
        </div>
      </section>

      {docs.length > 0 && (
        <section className="bg-muted py-16 md:py-24">
          <div className="container-site">
            <SectionHeading title="Certificates & documents" />
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {docs.map((d, i) => (
                <Reveal key={d.id} delay={i * 60}>
                  <li>
                    <a
                      href={d.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lux-card flex gap-3 rounded-xl p-5 hover:text-primary"
                    >
                      <FileText className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span>
                        <span className="font-semibold">{d.title}</span>
                        {d.description && (
                          <span className="block text-sm text-muted-foreground">
                            {d.description}
                          </span>
                        )}
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
