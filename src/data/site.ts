export const site = {
  name: 'Ashish Prajapati',
  wordmark: 'Ashish.',
  location: 'India',
  roles: ['Full-Stack Developer', 'AI/ML Enthusiast', 'Software Developer', 'Problem Solver'],
  headline: "Hello, I'm Ashish Prajapati.",
  tagline: 'Developer by passion. Engineer by curiosity.',
  intro:
    'I build digital experiences, intelligent applications, and software solutions by combining modern development practices with emerging technologies.',
  philosophy: 'Building with curiosity. Learning without limits. Creating with purpose.',
  email: 'ap5381545@gmail.com',
  github: 'https://github.com/Anticoder03',
  linkedin: 'https://www.linkedin.com/in/ashish-prajapati-68bb82242/',
  devto: 'https://dev.to/anticoder03',
  portfolio: 'https://ashish-prajapati.me/',
  resumeUrl: 'Ashish_Prajapati_Full_Stack_Developer_Resume.pdf',
} as const

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

export const socialLinks = [
  { label: 'GitHub', href: site.github, handle: '@Anticoder03' },
  { label: 'LinkedIn', href: site.linkedin, handle: 'Ashish Prajapati' },
  { label: 'Dev.to', href: site.devto, handle: '@anticoder03' },
] as const

export const education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Institution name to be added',
  status: 'In progress',
  note: 'Official institution name and dates will be added when supplied.',
} as const
