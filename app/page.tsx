import { Navigation } from '@/components/common/Navigation'
import { Footer } from '@/components/common/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Services } from '@/components/sections/Services'
import { Certifications } from '@/components/sections/Certifications'
import { Education } from '@/components/sections/Education'
import { ResumeSection } from '@/components/sections/ResumeSection'
import { Contact } from '@/components/sections/Contact'

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navigation />
      <main id="main-content" className="pt-16">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Services />
        <Certifications />
        <Education />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
