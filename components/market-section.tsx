import { Users, Store, TrendingUp, CreditCard } from 'lucide-react'

const metrics = [
  { icon: Users, value: '600M+', label: 'Indian internet users', sub: 'and growing every quarter' },
  { icon: Store, value: '12M+', label: 'Local merchants', sub: 'largely offline today' },
  { icon: TrendingUp, value: '$500B+', label: 'Hyperlocal commerce', sub: 'multi-billion-dollar opportunity' },
  { icon: CreditCard, value: '350M+', label: 'Digital payment users', sub: 'expanding UPI ecosystem' },
]

export function MarketSection() {
  return (
    <section className="relative overflow-hidden bg-foreground py-20 text-background sm:py-24">
      <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Market Opportunity
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            A generational shift in how India shops locally
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-background/70">
            India&apos;s digital adoption is meeting its vast, fragmented local
            retail economy. Velo sits exactly at that intersection.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-background/10 bg-background/5 p-6 backdrop-blur-sm transition-colors hover:bg-background/10"
            >
              <m.icon className="size-6 text-primary" />
              <p className="mt-4 text-4xl font-extrabold tracking-tight">
                {m.value}
              </p>
              <p className="mt-1 text-sm font-semibold">{m.label}</p>
              <p className="mt-0.5 text-xs text-background/60">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
