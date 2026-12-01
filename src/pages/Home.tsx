import { About } from '@/sections/About'
import { Achievements } from '@/sections/Achievements'
import { BeyondCoding } from '@/sections/BeyondCoding'
import { Certifications } from '@/sections/Certifications'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Github } from '@/sections/Github'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <Education />
      <Github />
      <BeyondCoding />
      <Contact />
    </>
  )
}
