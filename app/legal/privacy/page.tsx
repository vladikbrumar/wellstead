import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "WELLSTEAD privacy policy and data protection information.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="prose prose-invert prose-lg max-w-none">
          <h1 className="text-4xl font-bold font-heading mb-8">Privacy Policy</h1>

          <p className="text-[var(--muted)] mb-8">
            <strong>Effective Date:</strong> October 21, 2025
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">Introduction</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              WELLSTEAD (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your
              privacy. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our website and services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              Information We Collect
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--muted)] ml-4">
              <li>Name, email address, phone number, and mailing address</li>
              <li>Property details and service preferences</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Communications with our team</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              How We Use Your Information
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--muted)] ml-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Process your bookings and payments</li>
              <li>Communicate with you about services, updates, and promotions</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">
              Information Sharing
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              We do not sell your personal information. We may share your information
              with trusted service providers who assist us in operating our business,
              conducting our services, or serving you, as long as those parties agree to
              keep this information confidential.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">Data Security</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              We implement appropriate technical and organizational measures to protect
              your personal information. However, no method of transmission over the
              internet or electronic storage is 100% secure.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">Your Rights</h2>
            <p className="text-[var(--muted)] leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--muted)] ml-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold font-heading mb-4">Contact Us</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              <a href="mailto:privacy@wellstead.com" className="text-[var(--accent)] hover:underline">
                privacy@wellstead.com
              </a>
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
