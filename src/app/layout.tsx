import type { Metadata } from "next"
import { IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Code Nav",
  description: "Interactive codebase visualization with hacker aesthetics",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexMono.variable} antialiased`}
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#0a0a0a",
          overflow: "hidden",
          fontFamily: "IBM Plex Mono, Courier New, monospace",
        }}
      >
        {children}
      </body>
    </html>
  )
}
