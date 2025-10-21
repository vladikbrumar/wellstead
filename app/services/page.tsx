"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import CtaBanner from "../components/CtaBanner"
import { Sparkles, Wrench, Home as HomeIcon, CheckCircle2 } from "lucide-react"

const services = [
  {
    id: "cleaning",
    icon: Sparkles,
    title: "Deep Cleaning & Detailing",
    description:
      "Every corner immaculate, every surface gleaming. Our professional cleaning service goes beyond the surface to deliver exceptional results.",
    included: [
      "Complete kitchen deep clean (appliances, cabinets, counters)",
      "Bathroom sanitization (tub, shower, tiles, fixtures)",
      "Floor vacuuming and mopping (all surfaces)",
      "Dusting and wiping (baseboards, fans, fixtures)",
      "Window cleaning (interior)",
      "Trash removal and recycling",
    ],
    faqs: [
      {
        question: "How long does a deep cleaning take?",
        answer:
          "Typically 4-8 hours depending on home size and condition. We'll provide an accurate estimate during booking.",
      },
      {
        question: "What's included vs. excluded?",
        answer:
          "Included: all standard surfaces, fixtures, and floors. Excluded: exterior windows, carpet shampooing (available as add-on), biohazard cleaning.",
      },
      {
        question: "Do I need to be home?",
        answer:
          "Not required! Many clients provide access and leave us to work. We'll secure your home when complete.",
      },
      {
        question: "What's the pricing?",
        answer:
          "Pricing starts at $250 for smaller homes and varies by size and scope. Get an exact quote during booking.",
      },
    ],
  },
  {
    id: "handyman",
    icon: Wrench,
    title: "Handyman & Home Repairs",
    description:
      "Expert repairs and maintenance you can trust. From minor fixes to moderate projects, we handle it all with precision and care.",
    included: [
      "Painting & drywall repair",
      "Door & window adjustments",
      "Fixture installation (lights, fans, shelving)",
      "Minor plumbing (faucets, drains, toilets)",
      "Minor electrical (switches, outlets, fixtures)",
      "General carpentry and assembly",
    ],
    faqs: [
      {
        question: "What types of repairs do you handle?",
        answer:
          "We handle minor to moderate repairs. For major structural, electrical, or plumbing work, we'll refer you to licensed specialists.",
      },
      {
        question: "Are you licensed and insured?",
        answer:
          "Yes! We're fully licensed and insured for your peace of mind and protection.",
      },
      {
        question: "How do you price repairs?",
        answer:
          "We offer hourly rates starting at $95/hour, or can provide fixed quotes for specific projects upon request.",
      },
      {
        question: "Can you provide materials?",
        answer:
          "Absolutely! We can source materials for you, or you're welcome to provide your own to save on costs.",
      },
    ],
  },
  {
    id: "move-ready",
    icon: HomeIcon,
    title: "Move-Ready Service",
    description:
      "Our signature service: cleaning + repairs in one coordinated visit. The ultimate solution for home transitions.",
    included: [
      "Complete deep cleaning (as described above)",
      "All necessary minor repairs and touch-ups",
      "Paint touch-up and patching",
      "Fixture and hardware tightening",
      "Final walkthrough and punch-list completion",
      "Coordinated single-visit convenience",
    ],
    faqs: [
      {
        question: "Why choose Move-Ready over separate services?",
        answer:
          "Convenience, coordination, and cost savings. One team, one visit, everything handled — perfect for time-sensitive transitions.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "We recommend 1-2 weeks notice for move-ready services to ensure availability and proper planning.",
      },
      {
        question: "What if I only need cleaning OR repairs?",
        answer:
          "No problem! We offer each service separately. Move-Ready is ideal when you need both.",
      },
      {
        question: "What's the pricing for Move-Ready?",
        answer:
          "Pricing starts at $450 and varies by scope. You'll save 15-20% compared to booking services separately.",
      },
    ],
    isHighlight: true,
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--surface)] to-[var(--bg)]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
              Comprehensive home care solutions delivered with excellence and
              attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  {/* Service Overview */}
                  <div>
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                        service.isHighlight
                          ? "bg-[var(--accent)] text-[var(--bg)]"
                          : "bg-[var(--accent)]/10 text-[var(--accent)]"
                      }`}
                    >
                      <service.icon size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                      {service.title}
                    </h2>
                    {service.isHighlight && (
                      <div className="inline-block px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-4">
                        Most Popular
                      </div>
                    )}
                    <p className="text-lg text-[var(--muted)] mb-8">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-semibold font-heading mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3 mb-8">
                      {service.included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2
                            size={20}
                            className="text-[var(--accent)] mt-0.5 flex-shrink-0"
                          />
                          <span className="text-[var(--muted)]">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Button asChild size="lg">
                      <Link href="/book">Book This Service</Link>
                    </Button>
                  </div>

                  {/* FAQs */}
                  <div>
                    <h3 className="text-2xl font-bold font-heading mb-6">
                      Frequently Asked Questions
                    </h3>
                    <div className="space-y-4">
                      {service.faqs.map((faq, idx) => (
                        <Card key={idx}>
                          <CardHeader>
                            <CardTitle className="text-lg">
                              {faq.question}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-[var(--muted)]">{faq.answer}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>

                {index < services.length - 1 && (
                  <div className="mt-24 border-t border-[var(--line)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Not sure which service you need?"
        description="We're happy to discuss your specific needs and recommend the best solution for your home."
        primaryCta={{ text: "Book a Consultation", href: "/contact" }}
        secondaryCta={{ text: "View Pricing", href: "/book" }}
      />

      {/* JSON-LD Schema for Services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: services.map((service, index) => ({
              "@type": "Service",
              position: index + 1,
              name: service.title,
              description: service.description,
              provider: {
                "@type": "LocalBusiness",
                name: "WELLSTEAD",
              },
            })),
          }),
        }}
      />
    </div>
  )
}
