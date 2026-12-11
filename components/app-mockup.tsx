import {
  Search,
  Star,
  MapPin,
  Clock,
  CheckCircle2,
  Bike,
  Store,
} from 'lucide-react'

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-semibold text-foreground/80">
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <span className="h-2 w-4 rounded-sm bg-foreground/70" />
        <span className="h-2 w-3 rounded-sm bg-foreground/40" />
        <span className="h-2.5 w-5 rounded-[3px] border border-foreground/50" />
      </div>
    </div>
  )
}

const stores = [
  { name: 'Sharma Kirana Store', cat: 'Grocery', dist: '0.4 km', rating: 4.8, eta: '12 min' },
  { name: 'GreenLeaf Pharmacy', cat: 'Pharmacy', dist: '0.7 km', rating: 4.9, eta: '15 min' },
  { name: 'Daily Fresh Dairy', cat: 'Dairy', dist: '0.3 km', rating: 4.7, eta: '9 min' },
]

export function AppMockup() {
  return (
    <div className="animate-velo-float relative mx-auto w-[270px] sm:w-[300px]">
      {/* phone frame */}
      <div className="relative rounded-[2.6rem] border border-border bg-foreground/95 p-2 shadow-2xl">
        <div className="overflow-hidden rounded-[2.1rem] bg-background">
          <StatusBar />

          {/* header */}
          <div className="px-5 pb-3 pt-2">
            <div className="flex items-center gap-1 text-xs font-medium text-primary">
              <MapPin className="size-3.5" />
              Koramangala, Bengaluru
            </div>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-foreground">
              Nearby Stores
            </h3>
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
              <Search className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Search milk, paracetamol, bread…
              </span>
            </div>
          </div>

          {/* category chips */}
          <div className="flex gap-2 overflow-hidden px-5 pb-3">
            {['Grocery', 'Dairy', 'Pharmacy', 'Bakery'].map((c, i) => (
              <span
                key={c}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                  i === 0
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {c}
              </span>
            ))}
          </div>

          {/* store list */}
          <div className="space-y-2 px-5">
            {stores.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5"
              >
                <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Store className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-foreground">
                    {s.name}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-0.5 text-accent-foreground">
                      <Star className="size-3 fill-current" />
                      {s.rating}
                    </span>
                    <span>{s.dist}</span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="size-3" />
                      {s.eta}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* order tracking */}
          <div className="mx-5 mb-4 mt-3 rounded-xl bg-primary p-3 text-primary-foreground">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold opacity-90">
                Order #VL-2481
              </span>
              <span className="flex items-center gap-1 text-[10px] font-medium">
                <Bike className="size-3.5" /> On the way
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={`h-1 flex-1 rounded-full ${n < 3 ? 'bg-primary-foreground' : 'bg-primary-foreground/30'}`}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium">
              <CheckCircle2 className="size-3.5" />
              Arriving in 6 min · Rahul is 400m away
            </div>
          </div>
        </div>
      </div>

      {/* floating vendor card */}
      <div className="absolute -left-10 top-24 hidden w-40 rounded-2xl border border-border bg-card p-3 shadow-xl sm:block">
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-full bg-accent text-accent-foreground">
            <Store className="size-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-foreground">Anand Bakery</p>
            <p className="text-[9px] text-muted-foreground">Verified vendor</p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px]">
          <span className="font-semibold text-primary">142 orders today</span>
          <span className="flex items-center gap-0.5 text-accent-foreground">
            <Star className="size-2.5 fill-current" /> 4.9
          </span>
        </div>
      </div>

      {/* floating delivery badge */}
      <div className="absolute -right-6 bottom-28 hidden items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-xl sm:flex">
        <span className="relative grid size-9 place-items-center rounded-full bg-primary/10 text-primary">
          <Bike className="size-4" />
          <span className="absolute inset-0 animate-velo-pulse-ring rounded-full bg-primary/30" />
        </span>
        <div>
          <p className="text-[11px] font-bold text-foreground">9 min avg</p>
          <p className="text-[9px] text-muted-foreground">delivery time</p>
        </div>
      </div>
    </div>
  )
}
