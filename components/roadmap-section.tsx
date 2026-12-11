import { Rocket, Building2, Boxes, Globe2 } from 'lucide-react'

const milestones = [
  {
    year: '2026',
    icon: Rocket,
    title: 'Pilot Launch',
    desc: 'Launch in select Bengaluru neighborhoods with onboarded vendors and a community delivery fleet.',
  },
  {
    year: '2027',
    icon: Building2,
    title: 'Multi-city Expansion',
    desc: 'Scale to tier-1 and tier-2 cities, refining unit economics and the vendor playbook.',
  },
  {
    year: '2028',
    icon: Boxes,
    title: 'Vendor Services Ecosystem',
    desc: 'Roll out lending, inventory financing, and supply partnerships built on vendor data.',
  },
  {
    year: '2029',
    icon: Globe2,
    title: 'National Scale Operations',
    desc: 'Become the default digital infrastructure layer for local commerce across India.',
  },
]

export function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Roadmap
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Our path to national scale
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <div key={m.year} className="relative">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <m.icon className="size-5" />
                  </span>
                  <span className="text-2xl font-extrabold text-foreground/15">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-5 text-sm font-bold text-primary">{m.year}</p>
                <h3 className="mt-1 text-lg font-bold text-foreground">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
