'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowLeft, ExternalLink } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home',      href: '/',          color: '#00D4FF', glow: 'rgba(0,212,255,0.20)' },
  { label: 'Students',  href: '/students',  color: '#00D4FF', glow: 'rgba(0,212,255,0.20)' },
  { label: 'Educators', href: '/educators', color: '#5DE2FF', glow: 'rgba(93,226,255,0.20)' },
  { label: 'About',     href: '/about',     color: '#60A5FA', glow: 'rgba(96,165,250,0.20)' },
  { label: 'Contact Us', href: '/contact',  color: '#FF9A3D', glow: 'rgba(255,154,61,0.20)' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        initial={{ opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'linear-gradient(90deg, #eef4ff 0%, #e6eefb 25%, rgba(22,44,96,0.95) 42%, rgba(13,30,72,0.95) 60%, rgba(42,24,80,0.95) 100%)'
            : 'linear-gradient(90deg, #eef4ff 0%, #e8f0fc 25%, rgba(22,44,96,0.80) 42%, rgba(13,30,72,0.76) 60%, rgba(42,24,80,0.76) 100%)',
          backdropFilter: 'blur(24px) saturate(150%)',
          borderBottom: scrolled ? '1px solid rgba(0,212,255,0.22)' : '1px solid rgba(99,102,241,0.14)',
          boxShadow: scrolled ? '0 10px 40px rgba(4,10,28,0.5)' : 'none',
        }}
      >
        {/* Back strip */}
        <div
          className="border-b"
          style={{ borderColor: 'rgba(15,23,42,0.06)', background: 'transparent' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-8">
            {isHome ? (
              <a
                href="https://techtelligence.ae"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-body font-semibold transition-all duration-200 hover:gap-2"
                style={{ color: '#1d4ed8' }}
              >
                <ArrowLeft className="w-3 h-3" />
                Back to TechTelligence.ae
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            ) : (
              <button
                onClick={() => router.back()}
                className="inline-flex items-center gap-1.5 text-[11px] font-body font-semibold transition-all duration-200 hover:gap-2"
                style={{ color: '#2563eb' }}
              >
                <ArrowLeft className="w-3 h-3" />
                Back
              </button>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo → home */}
            <Link href="/" className="flex items-center gap-4 flex-shrink-0">
              <div>
                <NextImage
                  src="/dolphin-logo.png"
                  alt="STEM & Robotics Academy"
                  width={100}
                  height={100}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                {/* Line 1: STEM badge + "& Robotics" */}
                <div className="flex items-center gap-2 leading-none">
                  <span
                    className="px-2 py-1 rounded text-[11px] font-body font-black tracking-widest uppercase"
                    style={{
                      background: 'linear-gradient(135deg, #00D4FF 0%, #2E7CF6 100%)',
                      color: '#fff',
                      letterSpacing: '0.1em',
                    }}
                  >
                    STEM
                  </span>
                  <p
                    className="text-[17px] font-body font-bold tracking-widest uppercase leading-none"
                    style={{
                      background: 'linear-gradient(90deg, #1d4ed8 0%, #0891b2 45%, #EA580C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    &amp; Robotics
                  </p>
                </div>
                {/* Line 2: Academy · K-12 Program */}
                <div className="flex items-center gap-1.5 mt-1.5 leading-none">
                  <p
                    className="text-[11px] font-body font-semibold tracking-[0.18em] uppercase"
                    style={{ color: '#0E7490' }}
                  >
                    Academy
                  </p>
                  <span style={{ color: 'rgba(15,23,42,0.30)', fontSize: '9px' }}>·</span>
                  <p
                    className="text-[11px] font-body font-semibold tracking-[0.18em] uppercase"
                    style={{ color: '#EA580C' }}
                  >
                    K-12 Program
                  </p>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = link.href === '/' ? pathname === '/' : (pathname === link.href || pathname?.startsWith(link.href + '/'))
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="px-4 py-2 text-sm font-body font-semibold rounded-xl transition-all duration-200"
                    style={{
                      color: active ? link.color : 'rgba(255,255,255,0.65)',
                      background: active ? link.glow : 'transparent',
                      boxShadow: active ? `0 0 12px ${link.glow}` : 'none',
                    }}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-semibold text-sm text-white"
                style={{
                  background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)',
                  boxShadow: '0 8px 28px rgba(0,212,255,0.35)',
                }}
              >
                Enrol Now
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 right-0 z-[70] w-full max-w-xs flex flex-col lg:hidden"
              style={{ background: '#0A1C42', borderLeft: '1px solid rgba(0,212,255,0.18)' }}
            >
              <div
                className="flex items-center justify-between p-5 border-b"
                style={{ borderColor: 'rgba(249,115,22,0.12)' }}
              >
                <span className="font-display font-semibold text-white text-lg">Menu</span>
                <button
                  className="p-2 rounded-lg text-white/70 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-5 space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-sm font-body font-medium text-white/75 hover:text-white hover:bg-white/5 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-3 mt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  {isHome ? (
                    <a
                      href="https://techtelligence.ae"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-body font-medium transition-colors"
                      style={{ color: 'rgba(251,146,60,0.85)' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to TechTelligence.ae
                      <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                    </a>
                  ) : (
                    <button
                      className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-body font-medium w-full transition-colors"
                      style={{ color: 'rgba(192,132,252,0.85)' }}
                      onClick={() => { setMobileOpen(false); router.back() }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}
                </div>
              </nav>

              <div className="p-5 border-t" style={{ borderColor: 'rgba(249,115,22,0.12)' }}>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center px-5 py-3 rounded-xl font-display font-semibold text-sm text-white"
                  style={{ background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Enrol Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
