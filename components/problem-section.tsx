import { EyeOff, Puzzle, TrendingDown, MessageSquareOff } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const problems = [
  {
    icon: EyeOff,
    stat: '68%',
    title: 'Invisible online',
    desc: 'Local businesses struggle with online visibility and get buried under large aggregators.',
  },
  {
    icon: Puzzle,
    stat: '5+ apps',
    title: 'Fragmented experience',
    desc: 'Customers rely on fragmented solutions, juggling multiple apps for groceries, medicine and essentials.',
  },
  {
    icon: TrendingDown,
    stat: '₹40k/mo',
    title: 'Lost revenue',
    desc: 'Small vendors lose sales due to lack of digital infrastructure and discovery tools.',
  },
  {
    icon: MessageSquareOff,
    stat: '2x delays',
    title: 'Broken communication',
    desc: 'Delivery and communication remain inefficient, leading to cancellations and frustration.',
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="The Problem"
          title="Local commerce is broken for everyone"
          subtitle="Neighborhood vendors and the customers who love them are both underserved by today's digital tools."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-destructive/10 text-destructive">
                <p.icon className="size-5" />
              </div>
              <p className="mt-5 text-3xl font-extrabold tracking-tight text-foreground">
                {p.stat}
              </p>
              <h3 className="mt-1 text-base font-bold text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
