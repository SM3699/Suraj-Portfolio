'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)]
  const visibleCategories =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.category === activeCategory)

  return (
    <section id="skills" className="py-20 md:py-28 bg-card/50 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
            03. Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Skills &amp; Tech Stack
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl">
            Full-stack web development, enterprise .NET &amp; SQL architecture, and modern Agentic AI / LLM tooling.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleCategories.map((group) => (
            <motion.div
              key={group.category}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-border bg-background hover:border-primary/40 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {group.category}
                </h3>
                <p className="text-xs text-muted-foreground mb-5">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/15"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
