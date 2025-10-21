import { NextResponse } from "next/server"
import { z } from "zod"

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

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate the request body
    const validationResult = bookingSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const bookingData = validationResult.data

    // Log the booking for now (in production, this would save to database)
    console.log("=== NEW BOOKING RECEIVED ===")
    console.log("Service:", bookingData.service)
    console.log("Customer:", bookingData.name)
    console.log("Email:", bookingData.email)
    console.log("Phone:", bookingData.phone)
    console.log("Address:", bookingData.address)
    console.log("Date:", bookingData.date)
    console.log("Time Window:", bookingData.timeWindow)
    console.log("Property Details:", {
      bedrooms: bookingData.bedrooms,
      bathrooms: bookingData.bathrooms,
      sqft: bookingData.sqft,
      pets: bookingData.pets,
    })
    console.log("Notes:", bookingData.notes || "None")
    console.log("Source:", bookingData.source || "web")
    console.log("===========================")

    // TODO: Future implementations:
    // 1. Save booking to database
    // 2. Send confirmation email to customer using Nodemailer
    // 3. Send notification email to team
    // 4. Integrate with calendar/scheduling system (Calendly, ResOS, etc.)
    // 5. Send SMS confirmation if phone number is provided
    // 6. Create task in project management system

    /* Example email implementation:
    const nodemailer = require('nodemailer');

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: '"WELLSTEAD" <noreply@wellstead.com>',
      to: bookingData.email,
      subject: 'Booking Confirmation - WELLSTEAD',
      html: `
        <h1>Thank you for booking with WELLSTEAD!</h1>
        <p>We've received your booking request and will confirm within 24 hours.</p>
        <h2>Booking Details:</h2>
        <ul>
          <li>Service: ${bookingData.service}</li>
          <li>Date: ${bookingData.date}</li>
          <li>Time: ${bookingData.timeWindow}</li>
          <li>Address: ${bookingData.address}</li>
        </ul>
      `,
    });

    await transporter.sendMail({
      from: '"WELLSTEAD Bookings" <bookings@wellstead.com>',
      to: 'info@wellstead.com',
      subject: `New Booking: ${bookingData.service} - ${bookingData.name}`,
      html: `
        <h1>New Booking Received</h1>
        <p>Customer: ${bookingData.name}</p>
        <p>Phone: ${bookingData.phone}</p>
        <p>Email: ${bookingData.email}</p>
        <p>Service: ${bookingData.service}</p>
        <p>Date: ${bookingData.date} (${bookingData.timeWindow})</p>
        <p>Address: ${bookingData.address}</p>
      `,
    });
    */

    return NextResponse.json(
      {
        ok: true,
        message: "Booking received successfully",
        bookingId: `WELL-${Date.now()}`, // Temporary ID for demo
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Booking API error:", error)
    return NextResponse.json(
      {
        ok: false,
        error: "An error occurred while processing your booking",
      },
      { status: 500 }
    )
  }
}
