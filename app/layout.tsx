import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })

export const metadata: Metadata = {
  title: "Zenvexia Solutions | Technology & Digital Services",
  description:
    "Leading provider of web development, mobile app development, UI/UX design, and IT consulting services. Transform your digital presence with Zenvexia Solutions.",
  generator: "v0.app",
  keywords: ["web development", "app development", "UI/UX design", "IT consulting", "technology solutions"],
  authors: [{ name: "Zenvexia Solutions" }],
  icons: {
    icon: "/logo/siteicon.png",
    apple: "/logo/siteicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
