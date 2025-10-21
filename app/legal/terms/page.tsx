import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "WELLSTEAD terms of service and conditions of use.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="prose prose-invert prose-lg max-w-none">
          <h1 className="text-4xl font-bold font-heading mb-8">Terms of Service</h1>

          <p className="text-[var(--muted)] mb-8">
            <strong>Effective Date:</strong> October 21, 2025
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              By accessing or using WELLSTEAD&apos;s services, you agree to be bound by
              these Terms of Service. If you do not agree to these terms, please do not
              use our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              2. Services Description
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              WELLSTEAD provides premium home services including deep cleaning,
              handyman services, and move-ready packages in the Seattle, WA area. All
              services are subject to availability and scheduling.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              3. Booking and Cancellation
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              <strong>Bookings:</strong> All bookings are subject to confirmation. We
              will contact you within 24 hours to confirm your appointment.
            </p>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              <strong>Cancellations:</strong> Cancellations made at least 48 hours
              before the scheduled service will receive a full refund. Cancellations
              made within 48 hours may be subject to a cancellation fee.
            </p>
            <p className="text-[var(--muted)] leading-relaxed">
              <strong>Rescheduling:</strong> We understand plans change. Please contact
              us as soon as possible to reschedule your service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              4. Payment Terms
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              Payment is due upon completion of services unless otherwise agreed. We
              accept major credit cards and electronic payments. All prices are in USD
              and subject to applicable taxes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              5. Service Guarantee
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              We stand behind our work with a 100% satisfaction guarantee. If you&apos;re
              not completely satisfied with our service, please contact us within 24
              hours of service completion, and we&apos;ll make it right.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              6. Liability and Insurance
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              WELLSTEAD is fully licensed and insured. We take every precaution to
              protect your property. In the unlikely event of damage, please notify us
              immediately so we can address the situation.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              7. Client Responsibilities
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              Clients are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--muted)] ml-4">
              <li>Providing accurate property information and access</li>
              <li>Securing valuables and personal items</li>
              <li>Disclosing any hazardous conditions or special requirements</li>
              <li>Ensuring pets are secured during service</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              8. Limitation of Liability
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              To the fullest extent permitted by law, WELLSTEAD shall not be liable for
              any indirect, incidental, special, or consequential damages arising out of
              or in connection with our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              9. Changes to Terms
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be
              effective upon posting to our website. Your continued use of our services
              constitutes acceptance of any changes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              10. Contact Information
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              For questions about these Terms of Service, please contact us at:
              <br />
              <a href="mailto:info@wellstead.com" className="text-[var(--accent)] hover:underline">
                info@wellstead.com
              </a>
              <br />
              (206) 555-1234
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
