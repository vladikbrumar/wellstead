import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactCard() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <CardTitle>Get in Touch</CardTitle>
          <Badge variant="secondary">Licensed & Insured</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone
                size={20}
                className="text-[var(--accent)] mt-0.5 flex-shrink-0"
              />
              <div>
                <h4 className="font-medium mb-1">Phone</h4>
                <a
                  href="tel:+12065551234"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth"
                >
                  (206) 555-1234
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                size={20}
                className="text-[var(--accent)] mt-0.5 flex-shrink-0"
              />
              <div>
                <h4 className="font-medium mb-1">Email</h4>
                <a
                  href="mailto:info@wellstead.com"
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-smooth break-all"
                >
                  info@wellstead.com
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin
                size={20}
                className="text-[var(--accent)] mt-0.5 flex-shrink-0"
              />
              <div>
                <h4 className="font-medium mb-1">Service Area</h4>
                <p className="text-[var(--muted)]">
                  Seattle, WA
                  <br />
                  and surrounding areas
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                size={20}
                className="text-[var(--accent)] mt-0.5 flex-shrink-0"
              />
              <div>
                <h4 className="font-medium mb-1">Hours</h4>
                <p className="text-[var(--muted)]">
                  Mon - Sat: 8 AM - 6 PM
                  <br />
                  Sun: Closed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-6 pt-6 border-t border-[var(--line)]">
          <div className="aspect-video bg-[var(--surface)] rounded-xl flex items-center justify-center border border-[var(--line)]">
            <div className="text-center text-[var(--muted)]">
              <MapPin size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">Serving Seattle & Greater King County</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
