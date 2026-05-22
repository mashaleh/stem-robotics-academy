'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { studentCourses, type GradeBand } from '@/lib/courses'

type FilterOption = 'all' | GradeBand

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All Grades' },
  { value: 'k5', label: 'K–5' },
  { value: 'middle', label: 'Grades 6–8' },
  { value: 'high', label: 'Grades 9–12' },
]

const gradeMeta: Record<GradeBand, { label: string; border: string; bg: string; text: string; pill: string; hex: string }> = {
  k5:     { label: 'K–5',         border: 'border-green-500/30', bg: 'bg-green-500/10', text: 'text-green-400', pill: 'bg-green-500/20 text-green-300 border border-green-500/30', hex: '#22C55E' },
  middle: { label: 'Grades 6–8',  border: 'border-amber-500/30', bg: 'bg-amber-500/10', text: 'text-amber-400', pill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30', hex: '#F59E0B' },
  high:   { label: 'Grades 9–12', border: 'border-red-500/30',   bg: 'bg-red-500/10',   text: 'text-red-400',   pill: 'bg-red-500/20 text-red-300 border border-red-500/30',   hex: '#EF4444' },
}

const gradeBandOrder: GradeBand[] = ['k5', 'middle', 'high']

export default function StudentCatalogPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all')

  const visibleBands: GradeBand[] = activeFilter === 'all' ? gradeBandOrder : [activeFilter as GradeBand]

  const coursesByBand = useMemo(() => {
    const result: Record<GradeBand, typeof studentCourses> = { k5: [], middle: [], high: [] }
    for (const course of studentCourses) {
      result[course.grade].push(course)
    }
    return result
  }, [])

  const totalVisible = visibleBands.reduce((acc, band) => acc + coursesByBand[band].length, 0)

  return (
    <div className="min-h-screen" style={{ background: 'transparent' }}>
      {/* ── HERO ── */}
      <section className="relative pt-36 pb-16 lg:pt-44 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-texture" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
            <Link href="/" className="hover:text-gray-300 transition-colors">Academy</Link>
            <span>/</span>
            <span className="text-gray-300">Students</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-end justify-between">
            <div>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border bg-orange-500/10 border-orange-500/30 text-orange-400 mb-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <BookOpen className="w-3 h-3" />
                Student Course Catalogue
              </motion.div>
              <motion.h1
                className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Student{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500">
                  Courses
                </span>
              </motion.h1>
              <motion.p
                className="text-gray-400 text-lg max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {studentCourses.length}+ courses spanning Kindergarten to Grade 12 — robotics, coding, AI, IoT, space science and competition preparation.
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back to Academy
              </Link>
            </motion.div>
          </div>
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
                {opt.label}
              </button>
            ))}
            <span className="ml-auto text-gray-500 text-sm hidden sm:block">{totalVisible} courses</span>
          </div>
        </div>
      </div>

      {/* ── COURSE LISTING ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {visibleBands.map((band) => {
          const meta = gradeMeta[band]
          const courses = coursesByBand[band]

          const bySubject: Record<string, typeof courses> = {}
          for (const c of courses) {
            if (!bySubject[c.subject]) bySubject[c.subject] = []
            bySubject[c.subject].push(c)
          }
          const subjects = Object.keys(bySubject).sort()

          return (
            <section key={band}>
              <motion.div
                className={`relative rounded-2xl border p-6 mb-10 ${meta.border} ${meta.bg}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div
                  className="absolute top-0 left-6 right-6 h-px rounded-full opacity-60"
                  style={{ background: `linear-gradient(90deg, transparent, ${meta.hex}, transparent)` }}
                />
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-4xl font-display font-black text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(135deg, ${meta.hex}, ${meta.hex}80)` }}>
                    {meta.label}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${meta.pill}`}>{courses.length} courses</span>
                </div>
              </motion.div>

              <div className="space-y-12">
                {subjects.map((subject) => (
                  <div key={subject}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-2 h-6 rounded-full" style={{ backgroundColor: meta.hex }} />
                      <h3 className="text-white font-display font-bold text-xl">{subject}</h3>
                      <span className="text-gray-500 text-sm">({bySubject[subject].length})</span>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {bySubject[subject].map((course, ci) => (
                        <motion.div
                          key={course.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.05 * (ci % 6) }}
                          className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col hover:bg-white/10 transition-all group"
                        >
                          <div className="flex items-start gap-2 mb-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 mt-0.5 ${meta.pill}`}>
                              {meta.label}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/5 border border-white/10 text-gray-400 flex-shrink-0 mt-0.5">
                              {course.subject}
                            </span>
                          </div>
                          <h4 className="text-white font-semibold text-sm leading-snug mb-2 flex-1">{course.title}</h4>
                          <p className="text-gray-400 text-xs leading-relaxed mb-4">{course.description}</p>
                          <Link
                            href="/contact"
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.text} hover:opacity-80 transition-opacity mt-auto`}
                          >
                            Enrol <ArrowRight className="w-3 h-3" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* ── BOTTOM CTA ── */}
      <section className="py-20 border-t border-white/[0.06]" style={{ background: 'rgba(14,38,87,0.45)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-gray-400 text-lg mb-8">
              Contact us to enrol students, schedule workshops or discuss a school-wide STEM programme.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-400 hover:to-purple-500 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20"
              >
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/educators"
                className="inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all"
              >
                Educator PD Programmes
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
