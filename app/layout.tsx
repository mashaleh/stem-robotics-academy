import type { Metadata } from 'next'
import { Bricolage_Grotesque, Space_Grotesk } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-bricolage',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-clash-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'STEM & Robotics Academy — K-12 Programs | TechTelligence',
  description:
    'A comprehensive K-12 STEM and Robotics learning ecosystem — 76+ student courses spanning robotics, coding, AI, IoT, space and competition prep, plus 26+ educator PD programmes across 5 specialist tracks. Delivered across the MENA region.',
  keywords: ['STEM education MENA', 'K-12 robotics', 'robotics academy UAE', 'coding for kids', 'WRO FLL coaching', 'educator PD STEM'],
  openGraph: {
    title: 'STEM & Robotics Academy — K-12 Programs',
    description: 'K-12 STEM and Robotics programs and educator professional development across the MENA region.',
    siteName: 'STEM & Robotics Academy',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
