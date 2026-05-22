'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Cpu,
  GraduationCap,
  Zap,
  Bot,
  Code2,
  Wifi,
  Rocket,
  Trophy,
  ArrowRight,
} from 'lucide-react'
import { studentCourses, pdCourses, trackMeta } from '@/lib/courses'

const k5Count = studentCourses.filter((c) => c.grade === 'k5').length
const middleCount = studentCourses.filter((c) => c.grade === 'middle').length
const highCount = studentCourses.filter((c) => c.grade === 'high').length

const STATS = [
  { value: `${studentCourses.length}+`, label: 'student courses across K-12' },
  { value: `${pdCourses.length}+`, label: 'educator PD programmes' },
  { value: '5', label: 'professional development tracks' },
  { value: 'MENA', label: 'in-person & online delivery' },
]

const PATHWAYS = [
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: 'Student Academy',
    desc: `${studentCourses.length}+ courses across K-12 — from first-time robot builders to advanced AI engineers. Structured by grade band with clear subject progressions in robotics, coding, IoT, AI, space, and competition preparation.`,
    accent: '#00D4FF',
    href: '/students',
    cta: 'View Student Courses',
    tags: ['K–5 Green Track', 'Grades 6–8 Amber Track', 'Grades 9–12 Red Track'],
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Educator Academy',
    desc: `${pdCourses.length}+ specialist professional development programmes across 5 tracks — from curriculum design and hardware coaching to competition strategy and emerging technology. Delivered as intensive 1–3 day workshops.`,
    accent: '#2E7CF6',
    href: '/educators',
    cta: 'View Educator PD',
    tags: ['Track A: Curriculum', 'Track B: Hardware', 'Track C: Coding', 'Track D: Competition', 'Track E: Emerging Tech'],
  },
]

const GRADE_BANDS = [
  {
    n: '01',
    label: 'Kindergarten – Grade 5',
    count: k5Count,
    accent: '#22c55e',
    topics: ['STEM Exploration', 'LEGO Robotics', 'Scratch Coding', 'Space Science', 'AI Awareness'],
  },
  {
    n: '02',
    label: 'Grades 6–8',
    count: middleCount,
    accent: '#f59e0b',
    topics: ['Engineering Design', 'Smart Robotics', 'Python Foundations', 'IoT Systems', 'WRO & FLL Competition'],
  },
  {
    n: '03',
    label: 'Grades 9–12',
    count: highCount,
    accent: '#ef4444',
    topics: ['AI & Machine Learning', 'Autonomous Robotics', 'XR Development', 'Space Engineering', 'Data Science'],
  },
]

const THEMES = [
  { icon: <Bot className="w-4 h-4" />, title: 'Robotics & Physical Computing', desc: 'Hands-on hardware from LEGO SPIKE to XGO Robot Dog — every age group, every level.' },
  { icon: <Code2 className="w-4 h-4" />, title: 'Coding & Software Development', desc: 'Scratch → Python → JavaScript → AI/ML — a coherent progression across K-12.' },
  { icon: <Wifi className="w-4 h-4" />, title: 'IoT & Smart Systems', desc: 'Real sensors, real data, real-world problem solving from home to smart city.' },
  { icon: <Rocket className="w-4 h-4" />, title: 'Space & Future Technology', desc: 'From Little Astronauts to CanSat satellite builds — inspiring cosmic curiosity.' },
  { icon: <Trophy className="w-4 h-4" />, title: 'Competition & Innovation', desc: 'WRO, FLL, FTC, Science Olympiad — coached pathways to regional and national stages.' },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden" style={{ background: 'transparent' }}>
      {/* ─────────────── HERO ─────────────── */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-24 isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.045] pointer-events-none grid-texture"
        />
        {/* Orange orb — engineering/robotics */}
        <motion.div
          aria-hidden
          className="absolute top-20 -left-20 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.22) 0%, transparent 65%)' }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Violet orb — AI/space */}
        <motion.div
          aria-hidden
          className="absolute top-32 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(46,124,246,0.20) 0%, transparent 65%)' }}
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Cyan orb — technology/science */}
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7"
            style={{ background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.22)' }}
          >
            <Cpu className="w-3 h-3" style={{ color: '#5DE2FF' }} />
            <span className="text-[11px] font-body font-bold tracking-widest uppercase" style={{ color: '#7DD8F8' }}>
              MENA Region · K-12 · In-Person &amp; Online
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
          >
            STEM &amp; Robotics{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00D4FF 0%, #2E7CF6 50%, #6366F1 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Academy
            </span>
            <br className="hidden sm:block" /> Built for K-12.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="font-body text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            A comprehensive K-12 STEM and Robotics learning ecosystem — {studentCourses.length}+ student
            courses spanning robotics, coding, AI, IoT, space and competition prep, plus {pdCourses.length}+
            educator professional development programmes across 5 specialist tracks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/students"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)',
                boxShadow: '0 12px 36px rgba(0,212,255,0.32)',
              }}
            >
              Browse Student Courses
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/educators"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm transition-all"
              style={{
                background: 'rgba(0,212,255,0.06)',
                border: '1px solid rgba(0,212,255,0.2)',
                color: '#5DE2FF',
              }}
            >
              Educator PD Programmes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─────────────── STATS ─────────────── */}
      <section
        className="relative"
        style={{
          borderTop: '1px solid rgba(0,212,255,0.1)',
          borderBottom: '1px solid rgba(0,212,255,0.1)',
          background: 'rgba(8,22,52,0.7)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-7xl mx-auto">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="px-6 py-8 text-center"
              style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
            >
              <div
                className="font-display font-bold text-3xl sm:text-4xl mb-1"
                style={{
                  background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.value}
              </div>
              <div className="text-xs font-body leading-snug px-2" style={{ color: 'rgba(255,255,255,0.52)' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─────────────── TWO PATHWAYS ─────────────── */}
      <section className="relative py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span
              className="inline-block px-3.5 py-1.5 rounded-full text-[10px] font-body font-bold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(46,124,246,0.1)', border: '1px solid rgba(46,124,246,0.28)', color: '#60A5FA' }}
            >
              Two Pathways. One Academy.
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-4">
              Whether you{"'"}re{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                building the future or shaping it
              </span>
            </h2>
            <p className="font-body text-base max-w-3xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
              A programme designed for you — students building their future and the educators who guide them.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {PATHWAYS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="relative rounded-2xl p-7 overflow-hidden flex flex-col"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="absolute top-0 left-0 w-1 h-full" style={{ background: p.accent }} />
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                  style={{ background: `${p.accent}1f`, color: p.accent }}
                >
                  {p.icon}
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">{p.title}</h3>
                <p className="font-body text-sm leading-relaxed mb-5 flex-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-medium"
                      style={{ background: `${p.accent}14`, border: `1px solid ${p.accent}40`, color: p.accent }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={p.href}
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-display font-semibold text-sm text-white transition-all"
                  style={{ background: `linear-gradient(135deg, ${p.accent}, #6366F1)`, boxShadow: `0 8px 28px ${p.accent}35` }}
                >
                  {p.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── GRADE BANDS ─────────────── */}
      <section className="relative py-20 lg:py-24" style={{ background: 'rgba(8,22,52,0.65)', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span
              className="inline-block px-3.5 py-1.5 rounded-full text-[10px] font-body font-bold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.28)', color: '#5DE2FF' }}
            >
              Designed for Every Grade Band
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-3">
              Three bands, one journey
            </h2>
            <p className="font-body text-base max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Age-appropriate progressions — each band builds on the last, taking students from curious
              beginners to confident engineers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {GRADE_BANDS.map((b, i) => (
              <motion.div
                key={b.n}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="relative rounded-2xl p-6 overflow-hidden"
                style={{ background: `${b.accent}0d`, border: `1px solid ${b.accent}33` }}
              >
                <div
                  className="absolute top-0 left-6 right-6 h-px rounded-full opacity-60"
                  style={{ background: `linear-gradient(90deg, transparent, ${b.accent}, transparent)` }}
                />
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border mb-5"
                  style={{ background: `${b.accent}1f`, borderColor: `${b.accent}4d`, color: b.accent }}
                >
                  {b.label}
                </div>
                <div
                  className="font-display text-5xl font-black mb-1"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${b.accent}, ${b.accent}99)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {b.count}
                </div>
                <div className="font-body text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  courses available
                </div>
                <ul className="space-y-2">
                  {b.topics.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: b.accent }} />
                      {t}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/students"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ color: b.accent }}
                >
                  Browse courses <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── EDUCATOR TRACKS ─────────────── */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span
              className="inline-block px-3.5 py-1.5 rounded-full text-[10px] font-body font-bold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', color: '#93C5FD' }}
            >
              Educator PD Tracks
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-3">
              Five specialist tracks
            </h2>
            <p className="font-body text-base max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Workshops for every teaching need — delivered as intensive 1–3 day programmes.
            </p>
          </motion.div>

          <div className="space-y-4">
            {(Object.entries(trackMeta) as [string, { label: string; icon: string }][]).map(([key, track], i) => {
              const count = pdCourses.filter((p) => p.track === key).length
              const accent = ['#5DE2FF', '#6366F1', '#00D4FF', '#2E7CF6', '#FF9A3D'][i]
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-5 rounded-2xl p-5 transition-all"
                  style={{
                    background: `${accent}0d`,
                    border: `1px solid ${accent}33`,
                    borderLeft: `4px solid ${accent}`,
                  }}
                >
                  <div className="text-3xl flex-shrink-0">{track.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <span className="text-xs font-black uppercase tracking-widest" style={{ color: accent }}>
                        Track {key}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
                      >
                        {count} courses
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-base">{track.label}</h3>
                  </div>
                  <Link
                    href="/educators"
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold flex-shrink-0 hover:opacity-80"
                    style={{ color: accent }}
                  >
                    View <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─────────────── CROSS-CUTTING THEMES ─────────────── */}
      <section className="relative py-20 lg:py-24" style={{ background: 'rgba(8,22,52,0.65)', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span
              className="inline-block px-3.5 py-1.5 rounded-full text-[10px] font-body font-bold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(255,77,141,0.1)', border: '1px solid rgba(255,77,141,0.28)', color: '#FF7AAE' }}
            >
              Cross-Cutting Themes
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-3">
              Five foundational pillars
            </h2>
            <p className="font-body text-base max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Every course connects to one or more of these pillars — building coherent, long-term
              learning journeys.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {THEMES.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(0,212,255,0.1)', color: '#5DE2FF' }}
                >
                  {t.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base mb-1">{t.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    {t.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── CTA ─────────────── */}
      <section className="relative pb-24 lg:pb-32 pt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(255,77,141,0.08), rgba(46,124,246,0.10), rgba(0,212,255,0.06))',
              border: '1px solid rgba(0,212,255,0.25)',
            }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-25 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, #00D4FF 0%, transparent 70%)' }}
            />
            <div
              className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full opacity-15 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, #5DE2FF 0%, transparent 70%)' }}
            />

            <div
              className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.2)' }}
            >
              <Cpu className="w-3 h-3" style={{ color: '#5DE2FF' }} />
              <span className="text-[10px] font-body font-bold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Join Schools Across MENA
              </span>
            </div>

            <h2 className="relative font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-4">
              Ready to build the{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1, #5DE2FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                future of STEM?
              </span>
            </h2>
            <p className="relative font-body text-base sm:text-lg max-w-xl mx-auto mb-9 leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Get in touch to discuss programmes, schedules and pricing for your school.
            </p>
            <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-semibold text-base text-white"
                style={{ background: 'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)', boxShadow: '0 14px 40px rgba(0,212,255,0.35)' }}
              >
                Contact Us
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/students"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-semibold text-base text-white"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                Explore Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
