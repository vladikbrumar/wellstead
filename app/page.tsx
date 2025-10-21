"use client"

import Hero from "./components/Hero"
import ServiceCard from "./components/ServiceCard"
import CtaBanner from "./components/CtaBanner"
import TestimonialCarousel from "./components/TestimonialCarousel"
import { Sparkles, Wrench, Home as HomeIcon } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Deep Cleaning & Detailing",
    description: "Every corner immaculate, every surface gleaming",
    features: [
      "Top-to-bottom deep cleaning",
      "Detailed kitchen & bathroom sanitization",
      "Window & baseboard cleaning",
      "Move-in/move-out ready",
    ],
    href: "/services#cleaning",
  },
  {
    icon: Wrench,
    title: "Handyman & Home Repairs",
    description: "Expert repairs and maintenance you can trust",
    features: [
      "Minor to moderate home repairs",
      "Painting & drywall",
      "Fixture installation & updates",
      "Preventive maintenance",
    ],
    href: "/services#handyman",
  },
  {
    icon: HomeIcon,
    title: "Move-Ready Service",
    description: "Cleaning + repairs in one visit",
    features: [
      "Combined cleaning & repair service",
      "One-stop solution for transitions",
      "Coordinated scheduling",
      "Premium move-in/out package",
    ],
    href: "/services#move-ready",
    isHighlight: true,
  },
]

const testimonials = [
  {
    quote: "They handled everything. We just picked up the keys.",
    author: "Sarah M.",
    location: "Bellevue",
  },
  {
    quote:
      "Impeccable attention to detail. Our home has never looked better.",
    author: "James K.",
    location: "Capitol Hill",
  },
  {
    quote: "Professional, reliable, and genuinely care about their work.",
    author: "Michelle T.",
    location: "Queen Anne",
  },
  {
    quote: "The move-ready service saved us so much stress and time.",
    author: "David & Lisa R.",
    location: "Fremont",
  },
  {
    quote: "Worth every penny. Exceptional quality and service.",
    author: "Robert H.",
    location: "Ballard",
  },
  {
    quote: "They treated our home like it was their own. Highly recommend!",
    author: "Amanda J.",
    location: "West Seattle",
  },
]

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-4">
              Everything your home needs, handled with{" "}
              <span className="text-[var(--accent)]">excellence</span>
            </h2>
            <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
              From deep cleaning to expert repairs, we provide comprehensive home
              services that exceed expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-4">
              Trusted by Seattle homeowners
            </h2>
            <p className="text-lg text-[var(--muted)]">
              Hear what our clients have to say
            </p>
          </div>

          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner
        title="Ready to transform your home?"
        description="Book your service today and experience the WELLSTEAD difference. We're here to make your life easier."
        showQr={true}
      />

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "WELLSTEAD",
            description:
              "Premium home services provider in Seattle, WA. Offering deep cleaning, handyman services, and move-ready packages.",
            url: "https://wellstead.com",
            telephone: "+1-206-555-1234",
            email: "info@wellstead.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Seattle",
              addressRegion: "WA",
              addressCountry: "US",
            },
            areaServed: {
              "@type": "City",
              name: "Seattle",
            },
            priceRange: "$$-$$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "08:00",
                closes: "18:00",
              },
            ],
          }),
        }}
      />
    </div>
  )
}
