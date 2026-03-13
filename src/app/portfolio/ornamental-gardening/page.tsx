import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Ornamental Gardening",
  description:
    "View Isaiah's Figtree ornamental gardening portfolio. We create stunning decorative landscapes with flowering plants, shrubs, and seasonal displays in NYC.",
};

const images = [
  { src: "/images/ornamental-1.jpg", alt: "Ornamental garden design" },
  { src: "/images/ornamental-2.jpg", alt: "Flowering landscape project" },
  { src: "/images/ornamental-3.jpg", alt: "Decorative garden installation" },
  {
    src: "/images/ornamental-gardening-1.jpg",
    alt: "Ornamental plant arrangement",
  },
];

export default function OrnamentalGardeningPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(45,90,63,0.5),transparent_70%)]" />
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
              Ornamental Gardening
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Create Your Own{" "}
              <span className="italic text-gold">Paradise</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Our ornamental gardens are designed to delight the senses.
              From vibrant flowering borders to sculptural evergreen
              arrangements, we create outdoor spaces that feel like a retreat
              from the city.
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
