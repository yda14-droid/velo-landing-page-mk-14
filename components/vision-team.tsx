import Image from 'next/image'
import type { SVGProps } from 'react'
import { Quote } from 'lucide-react'

function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  )
}

function Twitter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function VisionTeam() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Vision */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 velo-grid-bg opacity-10" />
          <div className="relative">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70">
              Our Vision
            </span>
            <p className="mx-auto mt-5 max-w-3xl text-balance text-2xl font-extrabold leading-snug tracking-tight sm:text-4xl">
              Building the digital infrastructure for local commerce across
              India.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              The Team
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Founded to empower local commerce
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-md">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
              <div className="relative aspect-[4/3] w-full bg-secondary">
                <Image
                  src="/avatars/founder.png"
                  alt="Harsh Yadav, Founder and CEO of Velo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground">
                  Harsh Yadav
                </h3>
                <p className="text-sm font-semibold text-primary">
                  Founder &amp; CEO
                </p>
                <div className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <Quote className="mt-0.5 size-4 shrink-0 text-primary/40" />
                  <p>
                    Empowering local commerce through technology — giving every
                    neighborhood vendor the tools to thrive in the digital
                    economy.
                  </p>
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    <Linkedin className="size-4" />
                  </a>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    <Twitter className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
