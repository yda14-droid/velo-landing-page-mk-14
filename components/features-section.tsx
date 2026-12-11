import {
  Radar,
  MessageCircle,
  Truck,
  CalendarClock,
  LayoutGrid,
  BarChart3,
  Gift,
  Route,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const features = [
  { icon: Radar, title: 'Real-time vendor discovery', desc: 'Surface the closest, best-rated stores with live availability.' },
  { icon: MessageCircle, title: 'WhatsApp order integration', desc: 'Customers and vendors confirm orders on the channel they already use.' },
  { icon: Truck, title: 'Local delivery network', desc: 'A pool of neighborhood riders optimized for short, fast trips.' },
  { icon: CalendarClock, title: 'Scheduled deliveries', desc: 'Recurring milk, groceries and essentials on autopilot.' },
  { icon: LayoutGrid, title: 'Digital storefronts', desc: 'Every vendor gets a branded, shareable online store in minutes.' },
  { icon: BarChart3, title: 'Analytics for vendors', desc: 'Track orders, revenue and customers with simple dashboards.' },
  { icon: Gift, title: 'Customer loyalty programs', desc: 'Points, referrals and offers that bring shoppers back.' },
  { icon: Route, title: 'Route optimization', desc: 'Smart batching keeps delivery costs low and ETAs tight.' },
]

export function FeaturesSection() {
  return (
    <section id="features" className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Features"
          title="Everything a local business needs to go digital"
          subtitle="A complete operating system for hyperlocal commerce — for both sides of the transaction."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-foreground">
                {f.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
