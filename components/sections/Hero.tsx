'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download, MapPin } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/lib/constants'
import { slideInUp, slideInLeft, slideInRight } from '@/lib/animations'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const roles = [
  'Full Stack Developer',
  'Angular & Ionic Developer',
  'ASP.NET Core Web API Developer',
  'React & Node.js Developer',
  'Agentic AI & RAG Builder',
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center py-16 md:py-24 overflow-hidden">
      {/* Subtle background grid + radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern text-foreground/[0.04] dark:text-foreground/[0.05] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInLeft}
            className="lg:col-span-7 z-10"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card/80 backdrop-blur-sm text-xs font-medium text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to Full-Time Roles &amp; Projects
            </div>

            {/* Name */}
            <motion.h1
              variants={slideInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-[1.1] text-foreground"
            >
              Hi, I&apos;m{' '} <br />
              <span className="bg-gradient-to-r from-primary via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.name}
              </span>
            </motion.h1>

            {/* Rotating Role */}
            <div className="mb-6 h-10 sm:h-12 relative overflow-hidden">
              {roles.map((role, index) => (
                <motion.p
                  key={role}
                  initial={false}
                  animate={{
                    opacity: index === roleIndex ? 1 : 0,
                    y: index === roleIndex ? 0 : 18,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center text-xl sm:text-2xl font-semibold text-primary font-mono"
                >
                  &gt;_ {role}
                </motion.p>
              ))}
            </div>

            {/* Summary */}
            <motion.p
              variants={slideInUp}
              className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed"
            >
              {PORTFOLIO_DATA.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={slideInUp}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm sm:text-base hover:bg-primary/90 shadow-sm hover:shadow-md transition-all"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-card hover:bg-muted text-foreground rounded-lg font-semibold text-sm sm:text-base transition-all"
              >
                <Mail className="w-4 h-4 text-primary" />
                Hire / Contact Me
              </Link>

              <a
                href={PORTFOLIO_DATA.resume}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-border/80 hover:border-primary/50 rounded-lg font-medium text-sm sm:text-base text-muted-foreground hover:text-foreground transition-all"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              variants={slideInUp}
              className="flex flex-wrap items-center gap-6 pt-2 border-t border-border/60"
            >
              <div className="flex items-center gap-3">
                {[
                  { icon: FaGithub, url: PORTFOLIO_DATA.github, label: 'GitHub' },
                  { icon: FaLinkedin, url: PORTFOLIO_DATA.linkedin, label: 'LinkedIn' },
                  { icon: FaEnvelope, url: `mailto:${PORTFOLIO_DATA.email}`, label: 'Email' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.label !== 'Email' ? '_blank' : undefined}
                    rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>{PORTFOLIO_DATA.shortLocation}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Professional Portrait */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-[380px]">
              {/* Subtle ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary/20 via-sky-500/15 to-cyan-500/20 blur-xl opacity-80"
              />

              {/* Rounded-rectangle portrait frame */}
              <div className="relative rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-3 shadow-xl shadow-primary/10">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted border border-border/50">
                  <Image
                    src="/profile.jpg"
                    alt={`${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.title}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 380px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Compact caption strip */}
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-foreground">{PORTFOLIO_DATA.shortName}</p>
                    <p className="text-muted-foreground font-mono">{PORTFOLIO_DATA.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
