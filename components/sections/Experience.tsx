'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Briefcase, Calendar, MapPin, Layers } from 'lucide-react'
import { EXPERIENCE } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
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
            02. Professional Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Experience &amp; Enterprise Impact
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl">
            Production full-stack engineering across enterprise automotive workflows, financial billing logic, reporting, and multi-tenant APIs.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="space-y-10"
        >
          {EXPERIENCE.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${index}`}
              variants={itemVariants}
              className="relative pl-6 sm:pl-10 border-l-2 border-primary/30"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-sm"
              />

              {/* Experience Card */}
              <div className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 shadow-sm hover:border-primary/40 transition-colors">
                {/* Role & Company Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-border/70">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold mb-3">
                      <Briefcase className="w-3.5 h-3.5" />
                      {exp.position}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-sm text-muted-foreground font-mono">
                    <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                      <Calendar className="w-4 h-4 text-primary" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Featured Project Banner */}
                <div className="mt-6 rounded-xl border border-primary/20 bg-primary/[0.04] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary shrink-0" />
                      <h4 className="text-lg sm:text-xl font-bold text-foreground">
                        {exp.project}
                      </h4>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-primary/10 text-primary font-medium">
                      {exp.projectSubtitle}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h5 className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-4">
                    Key Responsibilities &amp; Deliverables
                  </h5>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="mt-7 pt-6 border-t border-border/70">
                  <p className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-3">
                    Technologies &amp; Architecture
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md bg-background border border-border text-xs font-mono font-medium text-foreground hover:border-primary/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
