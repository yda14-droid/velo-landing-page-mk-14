'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from 'recharts'
import {
  TrendingUp,
  IndianRupee,
  Users,
  ShoppingCart,
  ArrowUpRight,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const ordersData = [
  { d: 'Mon', v: 38 },
  { d: 'Tue', v: 52 },
  { d: 'Wed', v: 47 },
  { d: 'Thu', v: 65 },
  { d: 'Fri', v: 78 },
  { d: 'Sat', v: 96 },
  { d: 'Sun', v: 88 },
]

const revenueData = [
  { m: 'Jan', v: 42 },
  { m: 'Feb', v: 55 },
  { m: 'Mar', v: 61 },
  { m: 'Apr', v: 78 },
  { m: 'May', v: 92 },
  { m: 'Jun', v: 118 },
]

const retentionData = [
  { m: 'W1', v: 100 },
  { m: 'W2', v: 82 },
  { m: 'W3', v: 74 },
  { m: 'W4', v: 71 },
  { m: 'W5', v: 69 },
  { m: 'W6', v: 68 },
]

const productData = [
  { name: 'Milk 1L', v: 320 },
  { name: 'Bread', v: 268 },
  { name: 'Eggs', v: 240 },
  { name: 'Bananas', v: 188 },
  { name: 'Rice 5kg', v: 142 },
]

function Kpi({
  icon: Icon,
  label,
  value,
  delta,
}: {
  icon: typeof Users
  label: string
  value: string
  delta: string
}) {
  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-3">
      <div className="flex items-center justify-between">
        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4" />
        </span>
        <span className="flex items-center gap-0.5 text-[11px] font-semibold text-primary">
          <ArrowUpRight className="size-3" />
          {delta}
        </span>
      </div>
      <p className="mt-2 text-xl font-extrabold text-foreground">{value}</p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  )
}

function ChartCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-bold text-foreground">{title}</p>
      <div className="mt-3 h-32">
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function VendorDashboard() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Vendor Dashboard"
          title="Local vendors, powered by real data"
          subtitle="Velo turns every neighborhood shop into a data-driven business with insights they have never had access to before."
        />

        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
          {/* dashboard top bar */}
          <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-primary" />
              <p className="text-sm font-bold text-foreground">
                Sharma Kirana Store
              </p>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                Verified
              </span>
            </div>
            <span className="hidden text-xs text-muted-foreground sm:block">
              Last 30 days
            </span>
          </div>

          <div className="p-5">
            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Kpi icon={ShoppingCart} label="Daily orders" value="96" delta="18%" />
              <Kpi icon={IndianRupee} label="Revenue (mo)" value="₹1.18L" delta="28%" />
              <Kpi icon={Users} label="Retention" value="68%" delta="6%" />
              <Kpi icon={TrendingUp} label="Avg basket" value="₹420" delta="12%" />
            </div>

            {/* charts grid */}
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <ChartCard title="Daily Orders">
                <BarChart data={ordersData}>
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Bar dataKey="v" radius={[5, 5, 0, 0]} fill="var(--chart-1)" />
                </BarChart>
              </ChartCard>

              <ChartCard title="Revenue Growth">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Area type="monotone" dataKey="v" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#rev)" />
                </AreaChart>
              </ChartCard>

              <ChartCard title="Customer Retention">
                <LineChart data={retentionData}>
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <YAxis hide domain={[50, 100]} />
                  <Line type="monotone" dataKey="v" stroke="var(--chart-3)" strokeWidth={2.5} dot={{ r: 3, fill: 'var(--chart-3)' }} />
                </LineChart>
              </ChartCard>

              <ChartCard title="Popular Products">
                <BarChart data={productData} layout="vertical" margin={{ left: 8 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={64} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} />
                  <Bar dataKey="v" radius={[0, 5, 5, 0]}>
                    {productData.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? 'var(--chart-1)' : 'var(--chart-2)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
