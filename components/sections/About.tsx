'use client'

import { motion } from 'framer-motion'
import { MapPin, Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import { containerVariants, itemVariants } from '@/lib/animations'

export function About() {
  const highlights = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech CSE (2022–2026)',
      detail: 'CGPA: 9.06 • D Y Patil University',
    },
    {
      icon: Briefcase,
      label: 'Experience',
      value: 'Full Stack Developer Intern',
      detail: 'Codeest Software Technology Pvt. Ltd.',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Vashi, Sangli, Maharashtra',
      detail: 'Available Remote & On-Site',
    },
    {
      icon: Sparkles,
      label: 'Specialization',
      value: 'Full-Stack & Agentic AI',
      detail: 'Angular, React, .NET, Node.js, RAG',
    },
  ]

  return (
    <section id="about" className="py-20 md:py-28 bg-card/50 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
            01. About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Engineering Scalable Web &amp; Enterprise Software
          </h2>
        </motion.div>

        {/* Content Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              I&apos;m a motivated IT graduate (B.Tech in Computer Science &amp; Engineering, 2026, CGPA 9.06) with hands-on production experience in full-stack web development using{' '}
              <span className="text-foreground font-medium">
                Angular, Ionic, React, Node.js, and ASP.NET Core Web API
              </span>.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              At <span className="text-foreground font-medium">Codeest Software Technology Pvt. Ltd.</span>, I contribute to{' '}
              <span className="text-foreground font-medium">ARS-AUTOWORKS</span>, a live multi-tenant automotive workshop management system—building Counter Sale and Job Card workflows, GST &amp; invoice cancellation logic, RDLC/PDF reporting, and CQRS/MediatR backend APIs backed by SQL Server and Cosmos DB.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              Alongside enterprise full-stack engineering, I build modern AI-powered workflows with{' '}
              <span className="text-foreground font-medium">
                LangChain, LangGraph, RAG, Vectorless RAG, and Multi-Agent Systems
              </span>, focusing on reliability, guardrails, and clean architecture.
            </motion.p>

            {/* Key Focus Areas */}
            <motion.div variants={itemVariants} className="pt-4">
              <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">
                Core Focus Areas
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  'Full-Stack Web Apps',
                  'Multi-Tenant SaaS / ERP',
                  'CQRS & REST APIs',
                  'SQL Server & MongoDB',
                  'Agentic AI & RAG',
                  'Responsive UI/UX',
                ].map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 rounded-lg bg-primary/10 text-primary text-xs sm:text-sm font-medium border border-primary/15"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4"
          >
            {highlights.map((highlight) => {
              const Icon = highlight.icon

              return (
                <motion.div
                  key={highlight.label}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-xl bg-background border border-border hover:border-primary/40 transition-all shadow-sm"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>

                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    {highlight.label}
                  </p>

                  <h3 className="text-sm sm:text-base font-bold text-foreground mb-1">
                    {highlight.value}
                  </h3>

                  <p className="text-xs text-muted-foreground">
                    {highlight.detail}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
