import type { Metadata } from "next"
import TestimonialCarousel from "../components/TestimonialCarousel"
import CtaBanner from "../components/CtaBanner"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what Seattle homeowners are saying about WELLSTEAD's premium home services.",
}

const featuredTestimonials = [
  {
    quote: "They handled everything. We just picked up the keys.",
    author: "Sarah M.",
    location: "Bellevue",
  },
  {
    quote: "Impeccable attention to detail. Our home has never looked better.",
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

const allTestimonials = [
  {
    name: "Emily Chen",
    location: "Wallingford",
    rating: 5,
    service: "Deep Cleaning",
    quote:
      "I've used several cleaning services over the years, but WELLSTEAD is in a league of their own. They noticed things I didn't even think to mention and left my home absolutely spotless.",
  },
  {
    name: "Marcus Thompson",
    location: "Georgetown",
    rating: 5,
    service: "Move-Ready Service",
    quote:
      "We were selling our house and needed it perfect for showings. The WELLSTEAD team did both cleaning and minor repairs in one visit. It looked better than when we first bought it!",
  },
  {
    name: "Jennifer Park",
    location: "Greenlake",
    rating: 5,
    service: "Handyman Services",
    quote:
      "Had a list of small repairs that had been piling up for months. Their handyman knocked them all out in one afternoon. Professional, efficient, and reasonably priced.",
  },
  {
    name: "Thomas Rivera",
    location: "Madison Park",
    rating: 5,
    service: "Deep Cleaning",
    quote:
      "The team arrived on time, worked diligently, and were incredibly respectful of our home. Every surface gleamed when they were done. Will definitely use them again.",
  },
  {
    name: "Rachel Goldman",
    location: "Ravenna",
    rating: 5,
    service: "Move-Ready Service",
    quote:
      "Moving is stressful enough without worrying about deep cleaning and repairs. WELLSTEAD made that part completely painless. They coordinated everything and did an amazing job.",
  },
  {
    name: "Kevin Nguyen",
    location: "Columbia City",
    rating: 5,
    service: "Handyman Services",
    quote:
      "Quick response, fair pricing, and quality work. They fixed several issues that other handymen had struggled with. Very impressed.",
  },
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--surface)] to-[var(--bg)]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
              Trusted by{" "}
              <span className="text-[var(--accent)]">Seattle homeowners</span>
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what our clients have to
              say about their WELLSTEAD experience.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Testimonials Carousel */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TestimonialCarousel testimonials={featuredTestimonials} />
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-16">
            More from our clients
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allTestimonials.map((testimonial, index) => (
              <Card key={index} className="hover:-translate-y-0">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="fill-[var(--accent)] text-[var(--accent)]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <Quote
                    size={24}
                    className="text-[var(--accent)] opacity-50 mb-3"
                  />
                  <blockquote className="text-[var(--muted)] mb-6 leading-relaxed">
                    {testimonial.quote}
                  </blockquote>

                  {/* Author */}
                  <div>
                    <div className="font-semibold text-[var(--text)]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[var(--muted)]">
                      {testimonial.location}
                    </div>
                    <div className="text-xs text-[var(--accent)] mt-1">
                      {testimonial.service}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Join our satisfied clients"
        description="Experience the WELLSTEAD difference for yourself. Book your service today and see why Seattle homeowners trust us."
      />
    </div>
  )
}
