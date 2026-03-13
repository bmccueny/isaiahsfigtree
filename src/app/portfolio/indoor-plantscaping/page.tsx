import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Indoor Plantscaping",
  description:
    "Browse Isaiah's Figtree indoor plantscaping portfolio. We bring nature inside with tropical plants, living walls, and curated plant collections for NYC homes and offices.",
};

const images = [
  { src: "/images/indoor-1.jpg", alt: "Indoor plantscaping project" },
  { src: "/images/indoor-2.jpg", alt: "Office plant installation" },
  { src: "/images/indoor-3.jpg", alt: "Tropical indoor garden" },
  { src: "/images/indoor-4.jpg", alt: "Indoor plant arrangement" },
  { src: "/images/indoor-5.jpg", alt: "Living wall installation" },
  { src: "/images/indoor-6.jpg", alt: "Interior plant design" },
];

export default function IndoorPlantscapingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(45,90,63,0.5),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link
              href="/portfolio"
              className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Portfolio
            </Link>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Indoor Plantscaping
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Bring Nature Inside
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Our indoor plantscaping projects transform offices, lobbies,
              restaurants, and homes into vibrant, living spaces. We select
              plants that thrive in interior conditions and design arrangements
              that complement your existing space.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={images} />
        </div>
      </section>
    </>
  );
}
