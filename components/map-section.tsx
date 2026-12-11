'use client'

import { useState } from 'react'
import {
  Store,
  Star,
  Clock,
  Navigation,
  Activity,
  MapPin,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import {
  vendors,
  customer,
  categoryColors,
  type Vendor,
  type Category,
} from '@/components/map/map-data'

const categories = Object.keys(categoryColors) as Category[]

// roads on a 100x70 grid
const hRoads = [10, 24, 38, 52, 66]
const vRoads = [16, 34, 50, 66, 84]

// active delivery routes (vendor id -> customer)
const activeRouteVendorIds = [9, 15, 16, 8]

function MapPanel({
  vendor,
  onHover,
  active,
}: {
  vendor: Vendor
  onHover: (id: number | null) => void
  active: boolean
}) {
  return (
    <button
      onMouseEnter={() => onHover(vendor.id)}
      onMouseLeave={() => onHover(null)}
      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all ${
        active
          ? 'border-primary bg-primary/5 shadow-sm'
          : 'border-border bg-card hover:border-primary/40'
      }`}
    >
      <span
        className="grid size-9 shrink-0 place-items-center rounded-lg"
        style={{
          backgroundColor: `color-mix(in oklch, ${categoryColors[vendor.category]} 16%, transparent)`,
          color: categoryColors[vendor.category],
        }}
      >
        <Store className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {vendor.name}
        </p>
        <div className="mt-0.5 flex items-center gap-2.5 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Navigation className="size-3" />
            {vendor.distance}
          </span>
          <span className="flex items-center gap-0.5">
            <Clock className="size-3" />
            {vendor.eta}
          </span>
          <span className="flex items-center gap-0.5 font-semibold text-foreground">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            {vendor.rating}
          </span>
        </div>
      </div>
    </button>
  )
}

export function MapSection() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [activeCat, setActiveCat] = useState<Category | 'All'>('All')

  const filtered =
    activeCat === 'All'
      ? vendors
      : vendors.filter((v) => v.category === activeCat)

  const visibleIds = new Set(filtered.map((v) => v.id))

  return (
    <section id="map" className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Live Network"
          title="A real-time view of your neighborhood"
          subtitle="Every pin is a verified local vendor. Watch live delivery routes, active order heatmaps and instant ETAs across the area."
        />

        {/* category filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(['All', ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeCat === c
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {c !== 'All' && (
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: categoryColors[c as Category] }}
                />
              )}
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          {/* MAP */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-[oklch(0.97_0.01_160)] shadow-md">
            <svg
              viewBox="0 0 100 70"
              className="block h-[360px] w-full sm:h-[460px]"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="heat" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="oklch(0.62 0.16 158)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="oklch(0.62 0.16 158)" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="heat2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="oklch(0.72 0.15 80)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="oklch(0.72 0.15 80)" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* base */}
              <rect x="0" y="0" width="100" height="70" fill="oklch(0.965 0.012 160)" />

              {/* blocks */}
              {hRoads.slice(0, -1).map((y, i) =>
                vRoads.slice(0, -1).map((x, j) => (
                  <rect
                    key={`${i}-${j}`}
                    x={x + 1.5}
                    y={y + 1.5}
                    width={vRoads[j + 1] - x - 3}
                    height={hRoads[i + 1] - y - 3}
                    rx="1"
                    fill="oklch(0.99 0.005 160)"
                    opacity="0.9"
                  />
                )),
              )}

              {/* heatmaps (active order density) */}
              <circle cx={customer.x} cy={customer.y} r="26" fill="url(#heat)" />
              <circle cx="30" cy="30" r="18" fill="url(#heat2)" />
              <circle cx="64" cy="55" r="16" fill="url(#heat)" />

              {/* roads */}
              {hRoads.map((y) => (
                <line key={`h${y}`} x1="0" y1={y} x2="100" y2={y} stroke="oklch(0.9 0.01 160)" strokeWidth="2.4" strokeLinecap="round" />
              ))}
              {vRoads.map((x) => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="70" stroke="oklch(0.9 0.01 160)" strokeWidth="2.4" strokeLinecap="round" />
              ))}
              {/* road centerlines */}
              {hRoads.map((y) => (
                <line key={`hc${y}`} x1="0" y1={y} x2="100" y2={y} stroke="oklch(0.82 0.02 160)" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
              ))}

              {/* animated delivery routes */}
              {activeRouteVendorIds.map((id) => {
                const v = vendors.find((vv) => vv.id === id)!
                const midX = v.x
                const midY = customer.y
                const d = `M ${v.x} ${v.y} L ${midX} ${midY} L ${customer.x} ${customer.y}`
                return (
                  <g key={`route-${id}`}>
                    <path d={d} fill="none" stroke="oklch(0.62 0.16 158)" strokeWidth="0.7" strokeOpacity="0.25" />
                    <path
                      d={d}
                      fill="none"
                      stroke="oklch(0.62 0.16 158)"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                      className="animate-velo-dash"
                    />
                  </g>
                )
              })}

              {/* customer location */}
              <g>
                <circle cx={customer.x} cy={customer.y} r="3.4" fill="oklch(0.62 0.16 158)" opacity="0.25">
                  <animate attributeName="r" values="3;6;3" dur="2.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.35;0;0.35" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx={customer.x} cy={customer.y} r="2.2" fill="oklch(0.2 0.02 160)" />
                <circle cx={customer.x} cy={customer.y} r="0.9" fill="white" />
              </g>

              {/* vendor pins */}
              {vendors.map((v) => {
                const visible = visibleIds.has(v.id)
                const isHover = hovered === v.id
                return (
                  <g
                    key={v.id}
                    style={{
                      opacity: visible ? 1 : 0.18,
                      transition: 'opacity 0.3s',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={() => setHovered(v.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {isHover && (
                      <circle cx={v.x} cy={v.y} r="3.6" fill={categoryColors[v.category]} opacity="0.25" />
                    )}
                    <circle
                      cx={v.x}
                      cy={v.y}
                      r={isHover ? 2.3 : 1.8}
                      fill={categoryColors[v.category]}
                      stroke="white"
                      strokeWidth="0.6"
                      style={{ transition: 'r 0.2s' }}
                    />
                  </g>
                )
              })}
            </svg>

            {/* hovered vendor tooltip */}
            {hovered && (
              <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-border velo-glass px-3 py-2 shadow-lg">
                {(() => {
                  const v = vendors.find((vv) => vv.id === hovered)!
                  return (
                    <div>
                      <p className="text-xs font-bold text-foreground">{v.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {v.category} · {v.distance} · {v.eta}
                      </p>
                    </div>
                  )
                })()}
              </div>
            )}

            {/* live legend */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-border velo-glass px-3 py-1.5 shadow-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <span className="text-[11px] font-semibold text-foreground">
                {filtered.length} vendors active · 23 live orders
              </span>
            </div>
          </div>

          {/* SIDE PANEL */}
          <div className="rounded-3xl border border-border bg-card p-4 shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <MapPin className="size-4 text-primary" />
                Nearby vendors
              </h3>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-primary">
                <Activity className="size-3.5" />
                Live
              </span>
            </div>
            <div className="mt-3 max-h-[400px] space-y-2 overflow-y-auto pr-1 sm:max-h-[418px]">
              {filtered.map((v) => (
                <MapPanel
                  key={v.id}
                  vendor={v}
                  onHover={setHovered}
                  active={hovered === v.id}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
