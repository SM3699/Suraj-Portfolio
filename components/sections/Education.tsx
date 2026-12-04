'use client'

import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Medal } from 'lucide-react'
import { EDUCATION } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Education() {
  const icons = [GraduationCap, Medal, BookOpen]

  return (
    <section id="education" className="py-20 md:py-28">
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
            07. Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Education
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {EDUCATION.map((edu, index) => {
            const IconComponent = icons[index] || GraduationCap

            return (
              <motion.div
                key={edu.degree}
                variants={itemVariants}
                className="relative pl-8 sm:pl-10 border-l-2 border-primary/30"
              >
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[15px] top-4 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center ring-4 ring-background shadow-sm"
                >
                  <IconComponent className="w-3.5 h-3.5" />
                </div>

                {/* Content Card */}
                <div className="p-6 rounded-2xl bg-card/70 border border-border hover:border-primary/40 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="text-sm sm:text-base text-primary font-semibold mt-0.5">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-mono text-muted-foreground bg-background border border-border px-3 py-1 rounded-md">
                        {edu.duration}
                      </span>
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-md">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  {edu.details && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {edu.details}
                    </p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
