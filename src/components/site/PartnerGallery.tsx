import { Reveal } from "./Reveal";
import rdaImageOne from "@/assets/rda-1.jpeg";
import rdaImageTwo from "@/assets/rda-2.jpeg";
import rdaImageThree from "@/assets/rda-3.jpeg";
import rdaImageFour from "@/assets/rda-4.jpeg";

const IMAGES = [
  { src: rdaImageOne, alt: "Rwanda Diabetic Association representatives at a meeting" },
  { src: rdaImageTwo, alt: "Diabetes testing equipment and supplies" },
  { src: rdaImageThree, alt: "Diabetes testing supplies in use" },
  { src: rdaImageFour, alt: "Diabetes testing supplies prepared for use" },
];

export function PartnerGallery() {
  return (
    <section className="container-site pb-16 md:pb-24">
      <div className="mb-7 max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
          Partnership in action
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-primary-deep md:text-3xl">
          Rwanda Diabetic Association
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Select a photo to open it at full size.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {IMAGES.map((image, index) => (
          <Reveal key={image.src} delay={index * 70}>
            <a
              href={new URL(image.src, window.location.href).href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full-size image: ${image.alt}`}
              className="group block overflow-hidden rounded-xl border border-border shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-3/4 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
