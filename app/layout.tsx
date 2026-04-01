import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { OrganizationSchema, LocalBusinessSchema } from "@/components/json-ld"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Vrindavan Garden AI - Smart Plant Care Assistant",
  description:
    "Get expert AI-powered plant care assistance 24/7. Identify plants, learn care tips, and grow a thriving indoor garden with Vrindavan's intelligent botanical advisor.",
  generator: "v0.app",
  keywords: [
    "plant care",
    "AI assistant",
    "gardening",
    "indoor plants",
    "plant identification",
    "botanical advisor",
    "plant health",
    "expert tips",
  ],
  alternates: {
    canonical: "https://vrindavan-garden.ai/",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  openGraph: {
    siteName: "Vrindavan Garden AI",
    title: "Vrindavan Garden - AI-Powered Plant Care Assistant",
    description:
      "Expert plant care guidance powered by AI. Identify plants, get care tips, and become a confident plant parent.",
    type: "website",
    url: "https://vrindavan-garden.ai/",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/opengraph-vrindavan.jpg",
        alt: "Vrindavan Garden AI - Smart Plant Care",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vrindavan Garden - AI Plant Care Assistant",
    description:
      "Expert plant care guidance powered by AI. Identify plants and get personalized care tips.",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/opengraph-vrindavan.jpg",
        alt: "Vrindavan Garden AI",
      },
    ],
    creator: "@vrindavangardens",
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
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <OrganizationSchema />
        <LocalBusinessSchema />
      </head>
      <body className="font-sans bg-neutral-50 text-neutral-900 overflow-x-hidden">{children}</body>
    </html>
  )
}
