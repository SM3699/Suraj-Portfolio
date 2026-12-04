'use client'

import { motion } from 'framer-motion'
import { Brain, BarChart3, Cloud, Shield, Wifi, Code, Award, Trophy } from 'lucide-react'
import { CERTIFICATIONS, ACHIEVEMENTS } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

const certIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  BarChart3,
  Cloud,
  Shield,
  Wifi,
  Code,
}

export function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28">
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
            06. Recognition &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Achievements &amp; Certifications
          </h2>
        </motion.div>

        {/* Achievements Highlight */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {ACHIEVEMENTS.map((ach) => (
            <motion.div
              key={ach.title}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-primary/25 bg-primary/[0.04] flex items-start gap-4"
            >
              <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-mono font-semibold text-primary">
                    {ach.year}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                    {ach.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {ach.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CERTIFICATIONS.map((cert) => {
            const IconComponent = certIcons[cert.icon] || Award

            return (
              <motion.div
                key={cert.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="p-5 rounded-xl border border-border bg-card/70 hover:border-primary/40 transition-all flex items-start gap-4"
              >
                <div className="h-11 w-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-base font-bold text-foreground truncate">
                      {cert.title}
                    </h3>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {cert.provider}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
