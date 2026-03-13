import type { Metadata } from "next";
import AnimatedSection, {
  AnimatedStagger,
  AnimatedStaggerChild,
} from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Plants",
  description:
    "Explore the plants we source and deliver across NYC. From tropical indoor plants to edible gardens and ornamental varieties, Isaiah's Figtree has the perfect plant for your space.",
};

const plantCategories = [
  {
    title: "Indoor Plants",
    subtitle: "Tropical & Foliage Varieties",
    description:
      "Our indoor plant collection features lush tropical species that thrive in interior environments. We carefully source each plant for health, beauty, and adaptability to New York City living conditions.",
    plants: [
      "Bromeliads",
      "Aglaonemas",
      "Pothos",
      "Philodendrons",
      "Snake Plants",
      "Fiddle Leaf Figs",
      "Monstera",
      "Peace Lilies",
    ],
    accent: "Perfect for homes, offices, lobbies, and restaurants.",
    bgClass: "bg-cream",
  },
  {
    title: "Edible & Medicinal Plants",
    subtitle: "Grow Your Own Food & Medicine",
    description:
      "We source and install edible plants that flourish in urban gardens. From fruit trees to culinary herbs, we help you create a productive garden in any space, big or small.",
    plants: [
      "Blueberries",
      "Fruit Trees",
      "Culinary Herbs",
      "Medicinal Herbs",
      "Tomatoes",
      "Peppers",
      "Leafy Greens",
      "Microgreens",
    ],
    accent:
      "Fresh, organic produce and healing herbs right at your doorstep.",
    bgClass: "bg-white",
  },
  {
    title: "Ornamental Plants",
    subtitle: "Color, Texture & Beauty",
    description:
      "Our ornamental plant selection ranges from seasonal annuals to hardy perennials, providing year round color and interest to your outdoor spaces.",
    plants: [
      "Oxalis",
      "Zinnia",
      "Pansy",
      "Pieris",
      "Azaleas",
      "Hellebore",
      "Evergreens",
      "Ornamental Grasses",
    ],
    accent:
      "Seasonal rotations available to keep your garden vibrant all year.",
    bgClass: "bg-cream",
  },
];

export default function PlantsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(45,90,63,0.5),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Our Collection
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Plants We Love
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              We source the healthiest, most beautiful plants from trusted local
              and regional growers. Every plant we deliver is hand selected for
              quality and suited to thrive in your specific environment.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Plant Categories */}
      {plantCategories.map((category) => (
        <section key={category.title} className={`${category.bgClass} py-24`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
                  {category.subtitle}
                </p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-forest">
                  {category.title}
                </h2>
                <p className="mt-4 text-lg text-charcoal-light">
                  {category.description}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedStagger className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 md:grid-cols-4">
              {category.plants.map((plant) => (
                <AnimatedStaggerChild key={plant}>
                  <div className="flex items-center gap-3 rounded-xl bg-forest/5 p-4 transition-colors hover:bg-forest/10">
                    <svg
                      className="h-5 w-5 shrink-0 text-forest-light"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-charcoal">
                      {plant}
                    </span>
                  </div>
                </AnimatedStaggerChild>
              ))}
            </AnimatedStagger>

            <AnimatedSection delay={0.3} className="mt-8 text-center">
              <p className="text-sm italic text-charcoal-light">
                {category.accent}
              </p>
            </AnimatedSection>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-forest py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Looking for Something Specific?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              We can source almost any plant variety. Contact us with your wish
              list and we will do our best to find exactly what you need.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:isaiahsfigtree@gmail.com"
                className="rounded-full bg-gold px-8 py-4 font-semibold text-forest transition-all hover:bg-gold-light hover:shadow-xl"
              >
                Send Us Your Plant List
              </a>
              <a
                href="tel:917-484-0602"
                className="rounded-full border-2 border-white/30 px-8 py-4 font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                Call 917-484-0602
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
