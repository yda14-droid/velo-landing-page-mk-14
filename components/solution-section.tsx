import {
  Compass,
  MessagesSquare,
  CalendarClock,
  Truck,
  PackageSearch,
  Users,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const solutions = [
  {
    icon: Compass,
    title: 'Local vendor discovery',
    desc: 'Find verified neighborhood stores ranked by proximity, ratings and live availability.',
  },
  {
    icon: MessagesSquare,
    title: 'Direct vendor communication',
    desc: 'Chat with shop owners over WhatsApp to confirm items, substitutions and timing.',
  },
  {
    icon: CalendarClock,
    title: 'Scheduled ordering',
    desc: 'Set recurring grocery and dairy deliveries that arrive exactly when you need them.',
  },
  {
    icon: Truck,
    title: 'Hyperlocal fulfillment',
    desc: 'A community delivery network optimized for sub-10-minute neighborhood routes.',
  },
  {
    icon: PackageSearch,
    title: 'Real-time inventory',
    desc: 'See exactly what is in stock at each store before you place an order.',
  },
  {
    icon: Users,
    title: 'Community-driven commerce',
    desc: 'Loyalty, reviews and referrals that keep money circulating in the neighborhood.',
  },
]

export function SolutionSection() {
  return (
    <section id="solution" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="The Solution"
          title="One platform for your entire neighborhood"
          subtitle="Velo gives every local vendor a digital storefront and every customer a smarter way to shop nearby."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
