"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Testimonial {
  quote: string
  author: string
  location: string
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
  autoPlayInterval?: number
}

export default function TestimonialCarousel({
  testimonials,
  autoPlayInterval = 5000,
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [direction, setDirection] = useState(0)

  const nextTestimonial = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const prevTestimonial = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  const goToTestimonial = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (!isPaused && testimonials.length > 1) {
      const interval = setInterval(nextTestimonial, autoPlayInterval)
      return () => clearInterval(interval)
    }
  }, [isPaused, nextTestimonial, autoPlayInterval, testimonials.length])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  }

  if (testimonials.length === 0) return null

  return (
    <div
      className="relative max-w-4xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Customer testimonials carousel"
    >
      <div className="relative min-h-[280px] flex items-center justify-center px-12">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            <div className="text-center px-4">
              <Quote
                size={40}
                className="mx-auto mb-6 text-[var(--accent)] opacity-50"
              />
              <blockquote className="text-xl md:text-2xl font-medium text-[var(--text)] mb-6 leading-relaxed">
                {testimonials[currentIndex].quote}
              </blockquote>
              <cite className="not-italic">
                <div className="text-[var(--accent)] font-medium">
                  {testimonials[currentIndex].author}
                </div>
                <div className="text-[var(--muted)] text-sm">
                  {testimonials[currentIndex].location}
                </div>
              </cite>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        {testimonials.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 hover:bg-[var(--surface)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 hover:bg-[var(--surface)]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </Button>
          </>
        )}
      </div>

      {/* Dots Indicator */}
      {testimonials.length > 1 && (
        <div className="flex justify-center gap-2 mt-8" role="tablist">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-2 h-2 rounded-full transition-all transition-smooth ${
                index === currentIndex
                  ? "bg-[var(--accent)] w-8"
                  : "bg-[var(--line)] hover:bg-[var(--muted)]"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
              role="tab"
              aria-selected={index === currentIndex}
            />
          ))}
        </div>
      )}
    </div>
  )
}
