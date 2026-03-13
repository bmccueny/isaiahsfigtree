import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Isaiah's Figtree, a family-run NYC gardening and plantscaping business dedicated to bringing nature to urban spaces since 2015.",
};

const services = [
  "Garden Design & Installation",
  "Indoor Plantscaping",
  "Edible & Medicinal Gardening",
  "Ornamental Gardening",
  "Plant Sourcing & Delivery",
  "Garden Maintenance & Care",
  "Horticultural Therapy Workshops",
  "Terrarium & Botanical Craft Classes",
  "Children's Nature Walks & Education",
  "Community Garden Programs",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(45,90,63,0.5),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <Image
              src="/images/about-icon.png"
              alt="About Isaiah's Figtree"
              width={120}
              height={120}
              className="mx-auto mb-8"
            />
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Our Story
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              About Isaiah&apos;s Figtree
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-charcoal-light">
                Isaiah&apos;s Figtree is a team of passionate gardeners based in
                New York City. What started as a small family venture in 2015 has
                grown into a trusted name in urban gardening, plantscaping, and
                horticultural education across Manhattan, Brooklyn, Queens, and
                The Bronx.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-charcoal-light">
                We believe that everyone deserves access to green spaces,
                regardless of where they live. Our mission is to bring the
                beauty, tranquility, and health benefits of nature into homes,
                offices, schools, and communities across New York City.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-charcoal-light">
                Environmental sustainability is at the heart of everything we
                do. We use organic methods, source plants responsibly, and
                design gardens that work with nature rather than against it. From
                selecting drought tolerant species to building healthy soil
                ecosystems, every decision we make considers the long term health
                of our environment.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-charcoal-light">
                Our team brings together expertise in landscape design,
                horticulture, botanical arts, and education. Whether we are
                transforming a rooftop terrace, installing an indoor plant wall,
                planting an edible garden, or leading a workshop for seniors, we
                pour the same care and dedication into every project.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              What We Offer
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-forest">
              Our Services
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-lg bg-cream p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-light">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-charcoal">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Whether you have a specific project in mind or just want to
              explore the possibilities, we would love to hear from you.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:isaiahsfigtree@gmail.com"
                className="rounded-full bg-gold px-8 py-4 font-semibold text-forest transition-all hover:bg-gold-light hover:shadow-xl"
              >
                Email Us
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
