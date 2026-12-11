import { Compass, ScrollText, ShoppingBag, PackageCheck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const steps = [
  {
    icon: Compass,
    title: 'Discover nearby vendors',
    desc: 'Open Velo and instantly see verified neighborhood stores ranked by distance and rating.',
  },
  {
    icon: ScrollText,
    title: 'Browse products',
    desc: 'Search across stores with real-time inventory so you only see what is actually in stock.',
  },
  {
    icon: ShoppingBag,
    title: 'Place or schedule an order',
    desc: 'Order now or schedule recurring deliveries, and chat with the vendor to confirm details.',
  },
  {
    icon: PackageCheck,
    title: 'Receive from a local vendor',
    desc: 'Track your delivery in real time and get it from someone in your own neighborhood.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How It Works"
          title="From discovery to doorstep in four steps"
        />

        <div className="relative mt-14">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative text-center lg:text-left">
                <div className="relative z-10 mx-auto grid size-14 place-items-center rounded-2xl border border-border bg-card text-primary shadow-sm lg:mx-0">
                  <s.icon className="size-6" />
                  <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
