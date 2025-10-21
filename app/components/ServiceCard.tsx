"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LucideIcon, ArrowRight } from "lucide-react"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  href: string
  isHighlight?: boolean
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  href,
  isHighlight = false,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card
        className={`h-full flex flex-col ${
          isHighlight
            ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20"
            : ""
        }`}
      >
        <CardHeader>
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
              isHighlight
                ? "bg-[var(--accent)] text-[var(--bg)]"
                : "bg-[var(--accent)]/10 text-[var(--accent)]"
            }`}
          >
            <Icon size={28} />
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription className="text-base">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                <span className="text-[var(--accent)] mt-0.5">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button asChild variant="ghost" className="w-full group">
            <Link href={href}>
              Learn more
              <ArrowRight
                size={16}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
