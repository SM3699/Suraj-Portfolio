'use client'

import { motion } from 'framer-motion'
import { FileText, Download, ExternalLink, Briefcase, GraduationCap, Code2, Award } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/lib/constants'

export function ResumeSection() {
  const highlights = [
    {
      icon: Briefcase,
      title: 'Industry Experience',
      text: 'Full Stack Developer Intern at Codeest Software Technology Pvt. Ltd. (July 2025 – Present) on ARS-AUTOWORKS.',
    },
    {
      icon: GraduationCap,
      title: 'Academic Record',
      text: 'B.Tech CSE (2022–2026) with 9.06 CGPA • HSC 91.16% • SSC 89.80%.',
    },
    {
      icon: Code2,
      title: 'Full-Stack & AI',
      text: 'Angular, Ionic, React, Node.js, ASP.NET Core Web API, SQL Server, MongoDB, CQRS, MediatR, LangChain & RAG.',
    },
    {
      icon: Award,
      title: 'Achievements',
      text: 'Sou. Shantadevi D. Patil Merit Scholarship (100% fee waiver) & TCS iON NQT Cognitive (66.43%).',
    },
  ]

  return (
    <section id="resume" className="py-20 md:py-28 bg-card/50 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-border bg-background p-6 sm:p-10 md:p-12 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
                08. Curriculum Vitae
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
                Resume &amp; Quick Overview
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
                Download a clean PDF copy of my latest resume or preview my qualifications at a glance.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <a
                  href={PORTFOLIO_DATA.resume}
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 shadow-sm transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <a
                  href={PORTFOLIO_DATA.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card hover:border-primary/40 text-foreground text-sm font-semibold transition-all"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  View in Browser
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="p-4 sm:p-5 rounded-xl border border-border/80 bg-card/60"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="w-4 h-4 text-primary shrink-0" />
                      <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
