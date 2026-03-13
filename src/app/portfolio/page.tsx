import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection, {
  AnimatedStagger,
  AnimatedStaggerChild,
} from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Isaiah's Figtree portfolio of indoor plantscaping, edible gardening, and ornamental gardening projects across New York City.",
};

const categories = [
  {
    title: "Indoor Plantscaping",
    description:
      "Transforming interior spaces with lush tropical plants, living walls, and curated plant collections that breathe life into homes and offices.",
    image: "/images/indoor-plantscaping-1.jpg",
    href: "/portfolio/indoor-plantscaping",
  },
  {
    title: "Edible & Medicinal Gardening",
    description:
      "Growing food and healing herbs in urban spaces. From rooftop vegetable gardens to windowsill herb collections, we help you cultivate your own natural pharmacy and kitchen garden.",
    image: "/images/edible-gardening-1.jpg",
    href: "/portfolio/edible-gardening",
  },
  {
    title: "Ornamental Gardening",
    description:
      "Creating stunning visual landscapes with flowering perennials, ornamental grasses, shrubs, and seasonal displays that turn any outdoor space into a work of art.",
    image: "/images/ornamental-gardening-1.jpg",
    href: "/portfolio/ornamental-gardening",
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(45,90,63,0.5),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Our Portfolio
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Labors of Love
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Every project is a collaboration between our team and the natural
              world. Browse our work across three areas of expertise to see how
              we bring green spaces to life in New York City.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid gap-8 md:grid-cols-3">
            {categories.map((category) => (
              <AnimatedStaggerChild key={category.title}>
                <Link
                  href={category.href}
                  className="group block overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-xl"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-charcoal-light">
                      {category.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                      View Gallery
                      <svg
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              </AnimatedStaggerChild>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </>
  );
}
