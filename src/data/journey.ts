import type { JourneyStep } from '@/types'

export const journey: JourneyStep[] = [
  {
    id: 'curiosity',
    phase: 'Curiosity',
    title: 'Starting with the web',
    body: 'Began with HTML, CSS, and JavaScript, learning how interfaces are assembled and how the browser actually behaves.',
  },
  {
    id: 'depth',
    phase: 'Depth',
    title: 'Moving into full-stack',
    body: 'Added PHP, Laravel, and Python to the toolkit, working on CRM, inventory, and management applications with real databases.',
  },
  {
    id: 'intelligence',
    phase: 'Intelligence',
    title: 'Exploring AI and data',
    body: 'Moved into machine learning workflows, exploratory analysis, model training, and experimentation with local language models.',
  },
  {
    id: 'delivery',
    phase: 'Delivery',
    title: 'Shipping and operating',
    body: 'Focused on deployment, cloud tooling, and the less visible work that turns a project into something others can actually use.',
  },
]
