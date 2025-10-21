import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"

export const metadata: Metadata = {
  metadataBase: new URL("https://wellstead.com"),
  title: {
    default: "WELLSTEAD | Premium Home Services in Seattle",
    template: "%s | WELLSTEAD",
  },
  description:
    "One trusted team for life's transitions. We restore homes to flawless, move-ready condition — spotless, repaired, and cared for as if our own. Seattle's premier home services provider.",
  keywords: [
    "home services Seattle",
    "deep cleaning Seattle",
    "handyman services Seattle",
    "move-ready service",
    "home repairs Seattle",
    "premium home care",
  ],
  authors: [{ name: "WELLSTEAD" }],
  creator: "WELLSTEAD",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wellstead.com",
    title: "WELLSTEAD | Premium Home Services in Seattle",
    description:
      "One trusted team for life's transitions. We restore homes to flawless, move-ready condition.",
    siteName: "WELLSTEAD",
  },
  twitter: {
    card: "summary_large_image",
    title: "WELLSTEAD | Premium Home Services in Seattle",
    description:
      "One trusted team for life's transitions. We restore homes to flawless, move-ready condition.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
