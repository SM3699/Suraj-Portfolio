'use client'

import { motion } from 'framer-motion'
import { GitBranch, ExternalLink, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { PROJECTS, PORTFOLIO_DATA } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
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
            04. Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Projects &amp; Creations
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl">
            Full-stack applications built from the ground up with secure authentication, RESTful APIs, and responsive user interfaces.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="group flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all"
            >
              {/* Project Preview Image */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-muted border-b border-border/60">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-foreground text-xs font-mono font-medium border border-border/60">
                  {project.category}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mb-6">
                    <p className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-2.5">
                      Key Features
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <p className="text-xs font-mono font-semibold text-foreground uppercase tracking-widest mb-2.5">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-background border border-border text-xs font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/50 text-foreground text-sm font-medium transition-colors"
                  >
                    <GitBranch className="w-4 h-4 text-primary" />
                    Source Code
                  </a>

                  {project.link && project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* GitHub Profile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:border-primary/50 text-foreground font-semibold text-sm transition-all"
          >
            <GitBranch className="w-4 h-4 text-primary" />
            Explore More Repositories on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
