import { PageHero } from "@/components/site/PageHero";
import { PartnerGrid } from "@/components/site/PartnerGrid";
import { PartnerGallery } from "@/components/site/PartnerGallery";
import { CtaBand } from "@/components/site/CtaBand";
import { WaveDivider } from "@/components/site/Story3D";
import { useSeo } from "@/lib/seo";

export function PartnersPage() {
  useSeo(
    "Our Partners",
    "F-Solutions works with trusted healthcare organizations and manufacturers, including the Rwanda Diabetic Association.",
  );
  return (
    <>
      <PageHero variant="partners" eyebrow="Partnerships" title="Our Partners">
        We work with human and animal product manufactures and supplier service providers.
      </PageHero>
      <WaveDivider />
      <section className="container-site py-14 md:py-20">
        <PartnerGrid detailed />
      </section>
      <PartnerGallery />
      <CtaBand />
    </>
  );
}
