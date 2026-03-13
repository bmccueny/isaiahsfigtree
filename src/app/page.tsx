import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import AnimatedSection, {
  AnimatedStagger,
  AnimatedStaggerChild,
} from "@/components/AnimatedSection";

const services = [
  {
    title: "Gardening & Landscaping",
    description:
      "From garden bed installations to full landscape design, we create and maintain beautiful outdoor spaces across all five boroughs. Our eco-friendly approach ensures your garden thrives naturally.",
    image: "/images/garden-delivery.jpg",
    href: "/portfolio",
  },
  {
    title: "Plants & Garden Supplies",
    description:
      "We source and deliver high quality indoor and outdoor plants, planters, soil, and garden supplies. Whether you need a single statement plant or a full collection, we have you covered.",
    image: "/images/plants-planters.jpg",
    href: "/plants",
  },
  {
    title: "Workshops & Classes",
    description:
      "Join our horticultural therapy workshops, terrarium building classes, botanical craft sessions, and nature walks. Perfect for all ages and group sizes.",
    image: "/images/garden-workshops.jpg",
    href: "/workshops",
  },
];

const servicesList = [
  "Garden Design & Installation",
  "Indoor Plantscaping",
  "Edible & Medicinal Gardening",
  "Ornamental Gardening",
  "Plant Sourcing & Delivery",
  "Garden Maintenance",
  "Horticultural Therapy Workshops",
  "Terrarium & Botanical Craft Classes",
  "Children's Nature Education",
];

const testimonials = [
  {
    quote:
      "Isaiah's Figtree transformed my terrace into a lush paradise. Their knowledge of plants suited for NYC conditions is unmatched, and their team is always professional, punctual, and passionate about what they do. I could not recommend them more highly.",
    name: "Dr. Mary Macedonio",
  },
  {
    quote:
      "Working with Isaiah's Figtree was an absolute pleasure. They helped us set up an indoor plant wall in our office and the difference it made to the space and our team's morale was incredible. They truly understand how to bring nature into urban environments.",
    name: "Niko Rayne",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Services Section */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              What We Do
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-forest md:text-5xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-charcoal-light">
              We bring the beauty and benefits of nature to homes, offices, and
              communities throughout New York City.
            </p>
          </AnimatedSection>

          <AnimatedStagger className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <AnimatedStaggerChild key={service.title}>
                <Link
                  href={service.href}
                  className="group block overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-forest">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                      {service.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                      Learn More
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

      {/* Who We Are Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <div className="relative">
                <Image
                  src="/images/nyc-gardeners.jpg"
                  alt="Isaiah's Figtree team of NYC gardeners"
                  width={600}
                  height={450}
                  className="rounded-xl shadow-lg"
                />
                <div className="absolute -bottom-6 -right-6 rounded-xl bg-forest p-6 text-white shadow-lg max-sm:hidden">
                  <p className="font-heading text-3xl font-bold text-gold">
                    10+
                  </p>
                  <p className="text-sm text-white/80">Years of Service</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
                Who We Are
              </p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-forest">
                A Team of Passionate Gardeners
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-charcoal-light">
                Isaiah&apos;s Figtree is a team of passionate gardeners based in
                New York City. Since 2015, we have been dedicated to bringing
                the beauty and benefits of nature to urban spaces. From indoor
                plantscaping to ornamental gardens, our team provides
                personalized, eco-friendly solutions for homes, offices, and
                communities.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-charcoal-light">
                We believe that everyone deserves access to green spaces, and
                we are committed to environmental sustainability in everything
                we do.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {servicesList.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-2 text-sm text-charcoal"
                  >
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {service}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-8 inline-block rounded-full bg-forest px-8 py-3 font-semibold text-white transition-all hover:bg-forest-light hover:shadow-lg"
              >
                Learn More About Us
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-forest py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Testimonials
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
              What Our Clients Say
            </h2>
          </AnimatedSection>

          <AnimatedStagger className="mt-16 grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <AnimatedStaggerChild key={testimonial.name}>
                <div className="rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <svg
                    className="h-8 w-8 text-gold"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="mt-4 text-lg leading-relaxed text-white/80">
                    {testimonial.quote}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/10" />
                    <p className="font-heading text-sm font-semibold text-gold">
                      {testimonial.name}
                    </p>
                  </div>
                </div>
              </AnimatedStaggerChild>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </>
  );
}
