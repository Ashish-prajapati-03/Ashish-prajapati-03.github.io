import { Cpu, Music2, Plane, Swords, Tv } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const interests = [
  { label: 'Chess', icon: Swords, note: 'Patterns, patience, and better decisions.' },
  { label: 'Anime', icon: Tv, note: 'Stories and visual worlds worth studying.' },
  { label: 'Music', icon: Music2, note: 'A steady companion while building.' },
  { label: 'Traveling', icon: Plane, note: 'New places, new perspectives.' },
  { label: 'Emerging tech', icon: Cpu, note: 'The next thing to take apart and learn.' },
]

export function BeyondCoding() {
  return (
    <section id="beyond-coding" className="section-pad border-t border-line bg-raised/35" aria-labelledby="beyond-title">
      <div className="shell">
        <SectionHeading
          id="beyond-title"
          title="Beyond coding"
          lead="A few things that keep the curiosity running when the editor is closed."
        />

        <Reveal className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:px-0">
          {interests.map(({ label, icon: Icon, note }) => (
            <div
              key={label}
              className="min-w-[230px] flex-1 snap-start rounded-panel border border-line bg-surface p-6 sm:min-w-[240px]"
            >
              <Icon size={20} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
              <p className="mt-8 text-xl font-medium tracking-[-0.035em]">{label}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{note}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
