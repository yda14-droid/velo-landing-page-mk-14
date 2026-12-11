'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function WaitlistCta() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="waitlist" className="px-5 py-20 sm:py-24">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-xl sm:px-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Be first to bring Velo to your neighborhood
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Join 1,200+ vendors and customers on the waitlist. We&apos;re
            onboarding new neighborhoods every week.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full bg-primary/10 px-5 py-3 text-sm font-semibold text-primary">
              <CheckCircle2 className="size-5" />
              You&apos;re on the list! We&apos;ll be in touch soon.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@neighborhood.com"
                className="h-12 flex-1 rounded-full border border-border bg-background px-5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                aria-label="Email address"
              />
              <Button
                type="submit"
                size="lg"
                className="group h-12 rounded-full px-6 font-semibold"
              >
                Join Waitlist
                <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          )}
          <p className="mt-4 text-xs text-muted-foreground">
            No spam. Just early access and neighborhood updates.
          </p>
        </div>
      </div>
    </section>
  )
}
