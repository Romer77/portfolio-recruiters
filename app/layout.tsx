import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: 'Nicolás Romero | Automation Engineer & AI Solutions',
  description: 'Industrial Engineer specialized in process automation, AI integration, and intelligent systems. Python, n8n, LLMs, Computer Vision. San Rafael, Argentina.',
  keywords: ['Automation Engineer', 'AI Solutions', 'Industrial Engineer', 'Python', 'n8n', 'LLMs', 'OpenAI', 'Computer Vision', 'FastAPI', 'Process Automation'],
  authors: [{ name: 'Nicolás Romero' }],
  openGraph: {
    title: 'Nicolás Romero | Automation Engineer & AI Solutions',
    description: 'Industrial Engineer specialized in process automation, AI integration, and intelligent systems.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0e1629',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
