"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, QrCode } from "lucide-react"

interface CtaBannerProps {
  title: string
  description: string
  primaryCta?: {
    text: string
    href: string
  }
  secondaryCta?: {
    text: string
    href: string
  }
  showQr?: boolean
}

export default function CtaBanner({
  title,
  description,
  primaryCta = { text: "Book Online", href: "/book" },
  secondaryCta,
  showQr = false,
}: CtaBannerProps) {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/10 via-[var(--accent)]/5 to-transparent" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-6 text-balance">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-[var(--muted)] mb-10 max-w-2xl mx-auto text-balance">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="min-w-[200px] group">
              <Link href={primaryCta.href}>
                {primaryCta.text}
                <ArrowRight
                  size={18}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </Button>

            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="min-w-[200px]"
              >
                <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
              </Button>
            )}
          </div>

          {showQr && (
            <div className="mt-12 pt-12 border-t border-[var(--line)] max-w-md mx-auto">
              <div className="flex items-center justify-center gap-4 text-[var(--muted)]">
                <QrCode size={48} className="text-[var(--accent)]" />
                <div className="text-left">
                  <p className="font-medium text-[var(--text)] mb-1">
                    Scan to Book
                  </p>
                  <p className="text-sm">Quick access from your mobile device</p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
