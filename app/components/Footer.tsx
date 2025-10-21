import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--line)] mt-auto">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-heading mb-3">WELLSTEAD</h3>
            <p className="text-[var(--muted)] mb-4 max-w-md">
              One trusted team for life&apos;s transitions. Premium home services in
              Seattle, WA.
            </p>
            <Badge variant="secondary" className="mb-4">
              Licensed & Insured · Seattle, WA
            </Badge>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
                >
                  Book Online
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-[var(--muted)]">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+12065551234"
                  className="hover:text-[var(--accent)] transition-smooth"
                >
                  (206) 555-1234
                </a>
              </li>
              <li className="flex items-start space-x-2 text-[var(--muted)]">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@wellstead.com"
                  className="hover:text-[var(--accent)] transition-smooth"
                >
                  info@wellstead.com
                </a>
              </li>
              <li className="flex items-start space-x-2 text-[var(--muted)]">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>Seattle, WA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--muted)]">
            © {currentYear} WELLSTEAD. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="/legal/privacy"
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms"
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--line)] z-40">
        <Link
          href="/book"
          className="block w-full bg-[var(--accent)] text-[var(--bg)] text-center py-4 rounded-xl font-medium hover:bg-[var(--accent-600)] transition-smooth shadow-lg shadow-[var(--accent)]/20"
        >
          Book Online
        </Link>
      </div>
    </footer>
  )
}
