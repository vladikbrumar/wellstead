import type { Metadata } from "next"
import BookingForm from "../components/BookingForm"

export const metadata: Metadata = {
  title: "Book a Service",
  description:
    "Schedule your WELLSTEAD home service online. Quick, easy, and convenient booking.",
}

export default function BookPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
            Book Your Service
          </h1>
          <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
            Complete the form below to schedule your WELLSTEAD service. We&apos;ll
            confirm your appointment within 24 hours.
          </p>
        </div>

        <BookingForm />
      </div>
    </div>
  )
}
