'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Award, Clock } from 'lucide-react'
import { pdCourses, trackMeta, type PDTrack } from '@/lib/courses'

type FilterOption = 'all' | PDTrack

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All Tracks' },
  { value: 'A', label: 'Track A' },
  { value: 'B', label: 'Track B' },
  { value: 'C', label: 'Track C' },
  { value: 'D', label: 'Track D' },
  { value: 'E', label: 'Track E' },
]

const trackColors: Record<string, { border: string; bg: string; text: string; headerBg: string; hex: string; pillBg: string }> = {
  cyan:   { border: 'border-cyan-500/30',   bg: 'bg-cyan-500/5',   text: 'text-cyan-400',   headerBg: 'bg-cyan-500/10',   hex: '#00D4FF', pillBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
  violet: { border: 'border-violet-500/30', bg: 'bg-violet-500/5', text: 'text-violet-400', headerBg: 'bg-violet-500/10', hex: '#8B7CFF', pillBg: 'bg-violet-500/20 text-violet-300 border-violet-500/30' },
  orange: { border: 'border-blue-500/40',   bg: 'bg-blue-500/5',   text: 'text-blue-400',   headerBg: 'bg-blue-500/10',   hex: '#3B82F6', pillBg: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  red:    { border: 'border-pink-500/40',   bg: 'bg-pink-500/5',   text: 'text-pink-400',   headerBg: 'bg-pink-500/10',   hex: '#FF4D8D', pillBg: 'bg-pink-500/20 text-pink-300 border-pink-500/30' },
  amber:  { border: 'border-amber-500/40',  bg: 'bg-amber-500/5',  text: 'text-amber-400',  headerBg: 'bg-amber-500/10',  hex: '#FF9A3D', pillBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
}

const levelStyle: Record<string, string> = {
  Foundation:   'bg-green-500/20 text-green-300 border border-green-500/30',
  Intermediate: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  Advanced:     'bg-red-500/20 text-red-300 border border-red-500/30',
}

const trackOrder: PDTrack[] = ['A', 'B', 'C', 'D', 'E']

export default function EducatorPDPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all')

  const visibleTracks: PDTrack[] = activeFilter === 'all' ? trackOrder : [activeFilter as PDTrack]

  const coursesByTrack = useMemo(() => {
    const result: Record<PDTrack, typeof pdCourses> = { A: [], B: [], C: [], D: [], E: [] }
    for (const course of pdCourses) {
      result[course.track].push(course)
    }
    return result
  }, [])

  const totalVisible = visibleTracks.reduce((acc, t) => acc + coursesByTrack[t].length, 0)

  return (
    <div className="min-h-screen" style={{ background: 'transparent' }}>
      {/* ── HERO ── */}
      <section className="relative pt-36 pb-16 lg:pt-44 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-texture" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
            <Link href="/" className="hover:text-gray-300 transition-colors">Academy</Link>
            <span>/</span>
            <span className="text-gray-300">Educators</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-end justify-between">
            <div>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border bg-purple-500/10 border-purple-500/30 text-purple-400 mb-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Award className="w-3 h-3" />
                Educator Professional Development
              </motion.div>
              <motion.h1
                className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Educator{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500">
                  PD Programmes
                </span>
              </motion.h1>
              <motion.p
                className="text-gray-400 text-lg max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {pdCourses.length}+ specialist workshops across 5 tracks — delivered as intensive 1–3 day programmes for STEM educators across the MENA region.
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back to Academy
              </Link>
            </motion.div>
          </div>

          {/* Track overview pills */}
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {trackOrder.map((key) => {
              const track = trackMeta[key]
              const c = trackColors[track.color]
              return (
                <div key={key} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${c.border} ${c.headerBg} ${c.text}`}>
                  <span>{track.icon}</span>
                  Track {key}: {track.label}
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <div className="sticky top-[124px] z-30 bg-[#06122E]/85 backdrop-blur-md border-b border-white/[0.06] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setActiveFilter(opt.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === opt.value
                    ? 'bg-orange-500 text-[#0A1628] font-bold shadow-lg shadow-orange-500/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {opt.value !== 'all' && opt.value in trackMeta
                  ? `${trackMeta[opt.value as PDTrack].icon} ${opt.label}`
                  : opt.label}
              </button>
            ))}
            <span className="ml-auto text-gray-500 text-sm hidden sm:block">{totalVisible} programmes</span>
          </div>
        </div>
      </div>

      {/* ── TRACK LISTING ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {visibleTracks.map((key) => {
          const track = trackMeta[key]
          const c = trackColors[track.color]
          const courses = coursesByTrack[key]

          return (
            <section key={key}>
              <motion.div
                className={`relative rounded-2xl border p-7 mb-8 ${c.border} ${c.headerBg}`}
                style={{ borderLeftWidth: '4px', borderLeftColor: c.hex }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div
                  className="absolute top-0 left-6 right-6 h-px rounded-full opacity-40"
                  style={{ background: `linear-gradient(90deg, transparent, ${c.hex}, transparent)` }}
                />
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-4xl">{track.icon}</span>
                  <div>
                    <div className={`text-xs font-black uppercase tracking-widest ${c.text} mb-1`}>Track {key}</div>
                    <h2 className="font-display text-2xl font-bold text-white">{track.label}</h2>
                  </div>
                  <span className={`ml-auto px-3 py-1 rounded-full text-xs font-bold border ${c.pillBg}`}>
                    {courses.length} programmes
                  </span>
                </div>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {courses.map((course, ci) => (
                  <motion.div
                    key={course.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.07 * (ci % 6) }}
                    className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${c.pillBg}`}>
                        <Clock className="w-2.5 h-2.5" />
                        {course.duration}
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${levelStyle[course.level]}`}>
                        {course.level}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-sm leading-snug mb-2 flex-1">{course.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4">{course.description}</p>
                    <Link
                      href="/contact"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${c.text} hover:opacity-80 transition-opacity mt-auto`}
                    >
                      Register Interest <ArrowRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* ── CERTIFICATION STRIP ── */}
      <section className="py-16 border-t border-white/[0.06]" style={{ background: 'rgba(14,38,87,0.45)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-purple-600/20 border border-white/10 flex items-center justify-center flex-shrink-0">
              <Award className="w-10 h-10 text-orange-400" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-display text-2xl font-bold text-white mb-2">Certification &amp; Recognition</h3>
              <p className="text-gray-400 leading-relaxed">
                All STEM &amp; Robotics Academy educator PD programmes issue digital certificates of completion. Foundation and Advanced tracks are eligible for CPD hours recognition. Competition coaching programmes (Track D) include official WRO and FLL coach certification preparation.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-400 hover:to-purple-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/20 whitespace-nowrap"
            >
              Register Interest <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Build Your School&apos;s STEM Capacity
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              We deliver PD for individual teachers, entire departments or whole-school cohorts. Tailored scheduling available throughout the year.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-400 hover:to-purple-500 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20"
              >
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/students"
                className="inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all"
              >
                View Student Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
