"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles, Home as HomeIcon, Wrench } from "lucide-react"

const bookingSchema = z.object({
  service: z.enum(["cleaning", "handyman", "move-ready"], {
    required_error: "Please select a service",
  }),
  address: z.string().min(5, "Please enter a valid address"),
  bedrooms: z.coerce.number().min(0).max(20).optional(),
  bathrooms: z.coerce.number().min(0).max(20).optional(),
  sqft: z.coerce.number().min(0).optional(),
  pets: z.boolean().optional(),
  date: z.string().min(1, "Please select a date"),
  timeWindow: z.enum(["9-11", "1-3", "3-5"], {
    required_error: "Please select a time window",
  }),
  notes: z.string().optional(),
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  source: z.enum(["web", "qr"]).optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

const steps = [
  { id: 1, title: "Service", description: "Choose your service" },
  { id: 2, title: "Property", description: "Property details" },
  { id: 3, title: "Schedule", description: "Pick date & time" },
  { id: 4, title: "Contact", description: "Your information" },
  { id: 5, title: "Review", description: "Confirm & submit" },
]

export default function BookingForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    trigger,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      source: "web",
      pets: false,
    },
  })

  const watchedService = watch("service")
  const watchedData = watch()

  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormData)[] = []

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["service"]
        break
      case 2:
        fieldsToValidate = ["address"]
        break
      case 3:
        fieldsToValidate = ["date", "timeWindow"]
        break
      case 4:
        fieldsToValidate = ["name", "phone", "email"]
        break
    }

    const isValid = await trigger(fieldsToValidate)
    if (isValid && currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSuccess(true)
      } else {
        alert("There was an error submitting your booking. Please try again.")
      }
    } catch (error) {
      console.error("Booking error:", error)
      alert("There was an error submitting your booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-bold font-heading mb-4">
          Booking Request Received!
        </h2>
        <p className="text-[var(--muted)] text-lg mb-8 max-w-md mx-auto">
          Thank you for choosing WELLSTEAD. We&apos;ll contact you shortly to confirm your
          appointment.
        </p>
        <Button onClick={() => window.location.href = "/"}>
          Return to Home
        </Button>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex-1 relative">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    currentStep === step.id
                      ? "bg-[var(--accent)] text-[var(--bg)]"
                      : currentStep > step.id
                      ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                      : "bg-[var(--surface)] text-[var(--muted)]"
                  }`}
                >
                  {currentStep > step.id ? "✓" : step.id}
                </div>
                <div className="mt-2 text-xs text-center hidden sm:block">
                  <div className="font-medium text-[var(--text)]">{step.title}</div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`absolute top-5 left-[60%] w-full h-0.5 transition-all ${
                    currentStep > step.id
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--line)]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading mb-2">
                    Choose Your Service
                  </h2>
                  <p className="text-[var(--muted)]">
                    Select the service that best fits your needs
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card
                    className={`cursor-pointer ${
                      watchedService === "cleaning"
                        ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20"
                        : ""
                    }`}
                    onClick={() => setValue("service", "cleaning")}
                  >
                    <CardContent className="p-6 text-center">
                      <Sparkles
                        size={32}
                        className={`mx-auto mb-3 ${
                          watchedService === "cleaning"
                            ? "text-[var(--accent)]"
                            : "text-[var(--muted)]"
                        }`}
                      />
                      <h3 className="font-heading font-semibold mb-1">
                        Deep Cleaning
                      </h3>
                      <p className="text-sm text-[var(--muted)]">
                        Professional detailing
                      </p>
                    </CardContent>
                  </Card>

                  <Card
                    className={`cursor-pointer ${
                      watchedService === "handyman"
                        ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20"
                        : ""
                    }`}
                    onClick={() => setValue("service", "handyman")}
                  >
                    <CardContent className="p-6 text-center">
                      <Wrench
                        size={32}
                        className={`mx-auto mb-3 ${
                          watchedService === "handyman"
                            ? "text-[var(--accent)]"
                            : "text-[var(--muted)]"
                        }`}
                      />
                      <h3 className="font-heading font-semibold mb-1">
                        Handyman & Repairs
                      </h3>
                      <p className="text-sm text-[var(--muted)]">
                        Expert home repairs
                      </p>
                    </CardContent>
                  </Card>

                  <Card
                    className={`cursor-pointer ${
                      watchedService === "move-ready"
                        ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20"
                        : ""
                    }`}
                    onClick={() => setValue("service", "move-ready")}
                  >
                    <CardContent className="p-6 text-center">
                      <HomeIcon
                        size={32}
                        className={`mx-auto mb-3 ${
                          watchedService === "move-ready"
                            ? "text-[var(--accent)]"
                            : "text-[var(--muted)]"
                        }`}
                      />
                      <h3 className="font-heading font-semibold mb-1">
                        Move-Ready Service
                      </h3>
                      <p className="text-sm text-[var(--muted)]">
                        Cleaning + repairs in one
                      </p>
                    </CardContent>
                  </Card>
                </div>
                {errors.service && (
                  <p className="text-sm text-red-500">{errors.service.message}</p>
                )}
              </div>
            )}

            {/* Step 2: Property Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading mb-2">
                    Property Details
                  </h2>
                  <p className="text-[var(--muted)]">
                    Tell us about your property
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      {...register("address")}
                      placeholder="123 Main St, Seattle, WA 98101"
                      className="mt-1.5"
                    />
                    {errors.address && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="bedrooms">Bedrooms</Label>
                      <Input
                        id="bedrooms"
                        type="number"
                        {...register("bedrooms")}
                        placeholder="3"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Input
                        id="bathrooms"
                        type="number"
                        step="0.5"
                        {...register("bathrooms")}
                        placeholder="2"
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="sqft">Square Footage (optional)</Label>
                    <Input
                      id="sqft"
                      type="number"
                      {...register("sqft")}
                      placeholder="1500"
                      className="mt-1.5"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="pets"
                      {...register("pets")}
                      className="w-5 h-5 rounded border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    <Label htmlFor="pets" className="cursor-pointer">
                      I have pets in the home
                    </Label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Schedule */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading mb-2">
                    Schedule Your Service
                  </h2>
                  <p className="text-[var(--muted)]">
                    Choose your preferred date and time
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="date">Preferred Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      {...register("date")}
                      min={new Date().toISOString().split("T")[0]}
                      className="mt-1.5"
                    />
                    {errors.date && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.date.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>Time Window *</Label>
                    <div className="grid grid-cols-3 gap-3 mt-1.5">
                      {[
                        { value: "9-11", label: "9 AM - 11 AM" },
                        { value: "1-3", label: "1 PM - 3 PM" },
                        { value: "3-5", label: "3 PM - 5 PM" },
                      ].map((time) => (
                        <Card
                          key={time.value}
                          className={`cursor-pointer ${
                            watchedData.timeWindow === time.value
                              ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20"
                              : ""
                          }`}
                          onClick={() => setValue("timeWindow", time.value as any)}
                        >
                          <CardContent className="p-4 text-center">
                            <p className="text-sm font-medium">{time.label}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    {errors.timeWindow && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.timeWindow.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="notes">Special Notes (optional)</Label>
                    <Textarea
                      id="notes"
                      {...register("notes")}
                      placeholder="Any special instructions or requests..."
                      className="mt-1.5"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Information */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading mb-2">
                    Contact Information
                  </h2>
                  <p className="text-[var(--muted)]">
                    How can we reach you?
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="John Doe"
                      className="mt-1.5"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="(206) 555-1234"
                      className="mt-1.5"
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="john@example.com"
                      className="mt-1.5"
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Review */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading mb-2">
                    Review Your Booking
                  </h2>
                  <p className="text-[var(--muted)]">
                    Please review your information before submitting
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h4 className="font-medium text-[var(--muted)] mb-1">
                        Service
                      </h4>
                      <p className="text-lg capitalize">
                        {watchedData.service?.replace("-", " ")}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium text-[var(--muted)] mb-1">
                        Property
                      </h4>
                      <p>{watchedData.address}</p>
                      {(watchedData.bedrooms || watchedData.bathrooms) && (
                        <p className="text-sm text-[var(--muted)]">
                          {watchedData.bedrooms && `${watchedData.bedrooms} bed`}
                          {watchedData.bedrooms && watchedData.bathrooms && " · "}
                          {watchedData.bathrooms && `${watchedData.bathrooms} bath`}
                          {watchedData.sqft && ` · ${watchedData.sqft} sqft`}
                        </p>
                      )}
                    </div>

                    <div>
                      <h4 className="font-medium text-[var(--muted)] mb-1">
                        Schedule
                      </h4>
                      <p>
                        {watchedData.date &&
                          new Date(watchedData.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-[var(--muted)]">
                        {watchedData.timeWindow?.replace("-", " - ")}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium text-[var(--muted)] mb-1">
                        Contact
                      </h4>
                      <p>{watchedData.name}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {watchedData.phone} · {watchedData.email}
                      </p>
                    </div>

                    {watchedData.notes && (
                      <div>
                        <h4 className="font-medium text-[var(--muted)] mb-1">
                          Notes
                        </h4>
                        <p className="text-sm">{watchedData.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            type="button"
            variant="ghost"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            <ChevronLeft size={18} className="mr-1" />
            Back
          </Button>

          {currentStep < 5 ? (
            <Button type="button" onClick={nextStep}>
              Next
              <ChevronRight size={18} className="ml-1" />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Booking"}
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
