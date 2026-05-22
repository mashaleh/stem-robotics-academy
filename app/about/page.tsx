'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Cpu, Target, Globe, FlaskConical, Users, ArrowRight } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Hands-On & Project-Based',
    body: 'Every course is built around building, testing and iterating real projects — from LEGO robots to CanSat satellites — not passive lectures.',
    color: '#5DE2FF',
    bg: 'rgba(0,212,255,0.1)',
  },
  {
    icon: Globe,
    title: 'Regionally Rooted',
    body: 'Designed for the MENA & GCC education landscape — aligned with NGSS, CSTA and UAE MoE frameworks, and the UAE Space Program context.',
    color: '#60A5FA',
    bg: 'rgba(96,165,250,0.1)',
  },
  {
    icon: FlaskConical,
    title: 'Coherent K-12 Progression',
    body: 'A clear pathway from Scratch and BeeBots in K-5 through Python and machine learning in high school — skills that build on each other.',
    color: '#3DE07A',
    bg: 'rgba(61,224,122,0.1)',
  },
  {
    icon: Users,
    title: 'Educators First',
    body: 'We invest in teachers with 26+ professional development programmes, so every school can deliver world-class STEM with confidence.',
    color: '#FF7AAE',
    bg: 'rgba(255,122,174,0.1)',
  },
]

const stats = [
  { value: '76+', label: 'Student Courses' },
  { value: '26+', label: 'Educator PD Programmes' },
  { value: 'K-12', label: 'Age Coverage' },
  { value: 'MENA', label: 'Regional Focus' },
]

const founders = [
  {
    name: 'Dr. Osama S. Al Mashaleh',
    title: 'Co-Founder & CEO',
    bio: 'Dr. Osama leads the Academy\'s mission to make hands-on STEM and robotics education accessible to every school in the region. With deep expertise in education strategy and digital transformation, he drives the programmes that take students from curious beginners to confident engineers.',
    image: '/team-osama.jpg',
    initials: 'OA',
    gradient: 'linear-gradient(135deg, #00D4FF, #2563EB)',
  },
  {
    name: 'Eng. Israa Lulu',
    title: 'Co-Founder & Chief Learning Officer',
    bio: 'Israa architects the curriculum and educator training frameworks that make STEM learning stick. Her expertise in robotics systems and learning design ensures every student and teacher walks away with skills and confidence they can use immediately.',
    image: '/team-israa.png',
    initials: 'IL',
    gradient: 'linear-gradient(135deg, #60A5FA, #FF4D8D)',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1 },
  }),
}

export default function AboutPage() {
  return (
    <div style={{ background: 'transparent' }} className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 isolate overflow-hidden">
        <div aria-hidden className="absolute top-20 -left-20 w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.18) 0%, transparent 65%)' }} />
        <div aria-hidden className="absolute top-40 -right-20 w-[480px] h-[480px] rounded-full opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(46,124,246,0.15) 0%, transparent 65%)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7"
              style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.25)' }}>
              <Cpu className="w-3 h-3" style={{ color: '#5DE2FF' }} />
              <span className="text-[11px] font-body font-bold tracking-widest uppercase" style={{ color: '#7DD8F8' }}>
                About · STEM &amp; Robotics Academy
              </span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
              We Believe Every Student Can{' '}
              <span style={{
                background: 'linear-gradient(135deg, #5DE2FF 0%, #FF7AAE 60%, #60A5FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Build the Future
              </span>
            </h1>

            <p className="font-body text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
              The STEM &amp; Robotics Academy was built to close the gap between curiosity and capability — making hands-on robotics, coding, AI and engineering accessible, structured, and genuinely transformative for K-12 students across the MENA region.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="pb-16" style={{ background: 'transparent' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div key={s.label} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="rounded-2xl p-6 text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,212,255,0.12)' }}>
                <p className="font-display font-bold text-3xl sm:text-4xl mb-1"
                  style={{
                    background: 'linear-gradient(90deg, #5DE2FF, #60A5FA)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  {s.value}
                </p>
                <p className="font-body text-xs font-medium uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-20 lg:py-28" style={{ background: 'transparent' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-xs font-body font-bold tracking-widest uppercase mb-4" style={{ color: '#5DE2FF' }}>
                Our Story
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-snug mb-5">
                From Curiosity to Capability — One Coherent Journey
              </h2>
              <p className="font-body text-base leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                The Academy was founded on a simple observation: students across the MENA region are full of curiosity about robotics, space and AI — but too often the path forward is fragmented, hardware is intimidating, and teachers lack the support to deliver it well.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Our programme exists to change that. We provide a structured K-12 pathway — backed by industry-standard hardware and rigorous educator training — that turns STEM from a one-off activity into a long-term journey toward engineering, AI and competition success.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="rounded-2xl p-8 space-y-5"
                style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
                {[
                  'Hands-on robotics — LEGO SPIKE, micro:bit, Elecfreaks, XGO',
                  'A coherent coding path: Scratch → Python → AI/ML',
                  'Coached pathways to WRO, FLL, FTC and Science Olympiad',
                  'Aligned to NGSS, CSTA and UAE MoE frameworks',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0"
                      style={{ background: 'rgba(93,226,255,0.15)' }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#5DE2FF' }} />
                    </div>
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 lg:py-28" style={{ background: 'rgba(14,38,87,0.5)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <span className="inline-block text-xs font-body font-bold tracking-widest uppercase mb-4" style={{ color: '#5DE2FF' }}>
              What We Stand For
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">Our Core Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="rounded-2xl p-7"
                style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${v.color}22` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: v.bg, color: v.color }}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{v.title}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Co-Founders ── */}
      <section className="py-20 lg:py-28" style={{ background: 'transparent' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <span className="inline-block text-xs font-body font-bold tracking-widest uppercase mb-4" style={{ color: '#5DE2FF' }}>
              The Team
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">Meet the Co-Founders</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((f, i) => (
              <motion.div key={f.name} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="rounded-2xl p-8"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0" style={{ background: f.gradient }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget
                        target.style.display = 'none'
                        const parent = target.parentElement
                        if (parent) {
                          parent.style.display = 'flex'
                          parent.style.alignItems = 'center'
                          parent.style.justifyContent = 'center'
                          parent.innerHTML = `<span style="color:white;font-weight:700;font-size:1.25rem">${f.initials}</span>`
                        }
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-tight">{f.name}</h3>
                    <p className="font-body text-sm mt-0.5" style={{ color: '#5DE2FF' }}>{f.title}</p>
                  </div>
                </div>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{f.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 lg:py-28" style={{ background: 'rgba(0,212,255,0.03)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-5">
              Ready to Bring STEM Into Your School?
            </h2>
            <p className="font-body text-lg mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Join schools across the MENA region delivering world-class STEM and Robotics education to the next generation of engineers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/students"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg,#00D4FF,#2E7CF6)', boxShadow: '0 12px 32px rgba(0,212,255,0.28)' }}>
                Explore Courses
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm"
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.75)' }}>
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
