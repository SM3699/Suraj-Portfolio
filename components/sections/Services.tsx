'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Layers, Building2, Database, Bot, Check, ArrowRight } from 'lucide-react'
import { FREELANCE_SERVICES } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

const iconMap = {
  Layers,
  Building2,
  Database,
  Bot,
}

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-card/50 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
              05. Freelance Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
              How I Can Help Your Team
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl">
              Available for freelance engagements, contract engineering, and full-stack product builds for startups and international clients.
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shrink-0 w-fit"
          >
            Discuss a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {FREELANCE_SERVICES.map((service) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="p-6 sm:p-8 rounded-2xl border border-border bg-background hover:border-primary/40 transition-all shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-border/60">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-foreground/90 font-medium"
                    >
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
