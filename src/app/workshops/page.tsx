import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection, {
  AnimatedStagger,
  AnimatedStaggerChild,
} from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Workshops & Classes",
  description:
    "Join Isaiah's Figtree horticultural therapy workshops, terrarium building classes, botanical crafts, and nature walks. Over 500 workshops held for ages 2 to 98.",
};

const workshops = [
  {
    title: "Horticultural Therapy for Seniors",
    description:
      "Gentle, engaging gardening activities designed for senior centers and assisted living communities. These sessions promote physical mobility, cognitive stimulation, and social connection through the joy of working with plants.",
    image: "/images/workshop-seniors.jpg",
  },
  {
    title: "Botanical Crafts",
    description:
      "Get creative with nature. Our botanical craft workshops teach participants to create beautiful pressed flower art, botanical prints, wreaths, and plant based natural dyes. Perfect for team building events and private parties.",
    image: "/images/workshop-crafts.jpg",
  },
  {
    title: "DIY Terrariums",
    description:
      "Learn to build your own miniature garden ecosystem. We provide all the materials and expert guidance to help you create a stunning terrarium to take home. Great for all ages and skill levels.",
    image: "/images/workshop-terrarium.jpg",
  },
  {
    title: "Children's Nature Walks",
    description:
      "Interactive nature education for young learners. Our guided walks through NYC parks and gardens teach children about plants, ecosystems, and environmental stewardship through hands on exploration and discovery.",
    image: "/images/workshop-children.jpg",
  },
];

export default function WorkshopsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_60%,rgba(45,90,63,0.5),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Learn & Grow
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold text-white md:text-6xl">
              Horticultural Therapy & Education
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              We have led over 500 workshops for participants aged 2 to 98.
              Each session runs approximately 90 minutes and accommodates groups
              of 8 to 20 persons. Whether you are a school, senior center,
              corporate team, or community organization, we have a workshop
              tailored for you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { number: "500+", label: "Workshops Held" },
              { number: "2 to 98", label: "Ages Served" },
              { number: "90 min", label: "Per Session" },
              { number: "8 to 20", label: "Group Size" },
            ].map((stat) => (
              <AnimatedStaggerChild key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-bold text-forest md:text-4xl">
                  {stat.number}
                </p>
                <p className="mt-1 text-sm text-charcoal-light">
                  {stat.label}
                </p>
              </AnimatedStaggerChild>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* Workshop Cards */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-16 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Our Programs
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-forest">
              Workshop Offerings
            </h2>
          </AnimatedSection>

          <AnimatedStagger className="grid gap-8 md:grid-cols-2">
            {workshops.map((workshop) => (
              <AnimatedStaggerChild key={workshop.title}>
                <div className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={workshop.image}
                      alt={workshop.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-forest">
                      {workshop.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-light">
                      {workshop.description}
                    </p>
                  </div>
                </div>
              </AnimatedStaggerChild>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Book a Workshop
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Interested in bringing one of our workshops to your organization?
              We customize each session to fit your group's needs, interests,
              and abilities.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:isaiahsfigtree@gmail.com"
                className="rounded-full bg-gold px-8 py-4 font-semibold text-forest transition-all hover:bg-gold-light hover:shadow-xl"
              >
                Email to Book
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
