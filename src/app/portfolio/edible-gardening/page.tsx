import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Edible & Medicinal Gardening",
  description:
    "Explore Isaiah's Figtree edible and medicinal gardening portfolio. We design and install food gardens, herb gardens, and healing plant collections in NYC.",
};

const images = [
  { src: "/images/edible-1.jpg", alt: "Edible garden installation" },
  { src: "/images/edible-2.jpg", alt: "Herb garden project" },
  { src: "/images/edible-3.jpg", alt: "Medicinal plant garden" },
  {
    src: "/images/edible-gardening-1.jpg",
    alt: "Urban vegetable garden",
  },
];

export default function EdibleGardeningPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(45,90,63,0.5),transparent_70%)]" />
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
              Edible & Medicinal Gardening
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Natural Health & Wellness
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              We design and install edible and medicinal gardens that provide
              fresh, organic produce and healing herbs right at your doorstep.
              From rooftop vegetable plots to balcony herb collections, we make
              it easy to grow your own food in the city.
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
