import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { contentQuery } from "@/lib/data";
import { useSeo } from "@/lib/seo";
import { useCachedData } from "@/lib/query";

export function ContactPage() {
  useSeo(
    "Contact Us",
    "Contact F-Solutions Ltd in Kigali, Rwanda, for product information, quotations, bulk supply or partnerships. Email info@fsolutions.rw.",
  );
  const { data: c = {} } = useCachedData(contentQuery);
  const [searchParams] = useSearchParams();
  const value = searchParams.get("division");
  const division = value === "human_health" || value === "agrovet" ? value : undefined;
  const wa = c.contact_whatsapp?.replace(/[^\d]/g, "");
  const address =
    [c.contact_address, c.contact_location].filter(Boolean).join(", ") || "Kigali, Rwanda";
  return (
    <>
      <PageHero variant="contact" eyebrow="Get in touch" title="Contact Us">
        Request product information, availability, quotations, bulk supply or discuss a partnership.
      </PageHero>
      <section className="container-site grid gap-10 py-14 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-5">
          <Reveal>
            <div className="lux-card rounded-xl bg-secondary p-6">
              <h2 className="text-xl font-bold text-primary-deep">F-Solutions Ltd</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-2">
                  <MapPin className="size-5 shrink-0 text-primary" />
                  <address className="not-italic">
                    {c.contact_address && <span className="block">{c.contact_address}</span>}
                    <span className="block">{c.contact_location}</span>
                  </address>
                </li>
                <li className="flex gap-2">
                  <Mail className="size-5 shrink-0 text-primary" />
                  <a className="hover:text-primary" href={`mailto:${c.contact_email}`}>
                    {c.contact_email}
                  </a>
                </li>
                {c.contact_phone && (
                  <li className="flex gap-2">
                    <Phone className="size-5 shrink-0 text-primary" />
                    <a
                      className="hover:text-primary"
                      href={`tel:${c.contact_phone.replace(/\s/g, "")}`}
                    >
                      {c.contact_phone}
                    </a>
                  </li>
                )}
                {wa && (
                  <li className="flex gap-2">
                    <MessageCircle className="size-5 shrink-0 text-primary" />
                    <span>
                      <a
                        className="hover:text-primary"
                        href={`https://wa.me/${wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.contact_whatsapp}
                      </a>
                      <span className="block text-xs text-muted-foreground">
                        Prescriptions and quick questions
                      </span>
                    </span>
                  </li>
                )}
                {c.contact_hours && (
                  <li className="flex gap-2">
                    <Clock className="size-5 shrink-0 text-primary" />
                    <span>
                      <span className="block font-medium text-foreground">Opening hours</span>
                      <span>{c.contact_hours}</span>
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="lux-card rounded-xl border p-6 text-sm text-muted-foreground">
              <p>
                <strong className="text-health">Human Health:</strong> pharmaceuticals, sexual and
                reproductive health, medical devices and diagnostics.
              </p>
              <p className="mt-2">
                <strong className="text-agro">Agrovet:</strong> veterinary medicines, vaccines,
                animal nutrition and farm health products.
              </p>
            </div>
          </Reveal>
        </aside>
        <Reveal delay={150}>
          <div className="lux-card h-full rounded-xl border bg-card p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold text-primary-deep">Send us an enquiry</h2>
            <EnquiryForm key={division} division={division ?? "general"} />
          </div>
        </Reveal>
      </section>
      <section className="container-site pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-border shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-secondary px-5 py-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-primary-deep">
                <MapPin className="size-5 text-primary" />
                Find us at {address}
              </h2>
              <a
                href="https://www.google.com/maps/search/?api=1&query=-1.946194215372501%2C30.12839810286315"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
            <iframe
              title="F-Solutions Ltd location on Google Maps"
              src="https://www.google.com/maps?q=-1.946194215372501,30.12839810286315&z=16&t=m&output=embed"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block h-96 w-full border-0 md:h-112"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
