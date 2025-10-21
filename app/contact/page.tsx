import type { Metadata } from "next"
import ContactCard from "../components/ContactCard"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with WELLSTEAD. We're here to answer your questions and schedule your service.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
            Have questions? We&apos;re here to help. Reach out via phone, email, or
            use our online booking form.
          </p>
        </div>

        <ContactCard />

        {/* Additional Info */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-8">
            <h2 className="text-2xl font-bold font-heading mb-4">
              Prefer to book online?
            </h2>
            <p className="text-[var(--muted)] mb-6">
              Our online booking system is available 24/7 for your convenience.
              Get an instant quote and choose your preferred date and time.
            </p>
            <a
              href="/book"
              className="inline-flex items-center justify-center rounded-xl text-sm font-medium bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-600)] h-12 px-6 py-3 transition-smooth"
            >
              Book Online Now
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
