import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppMockup } from '@/components/app-mockup'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24"
    >
      {/* subtle background */}
      <div className="pointer-events-none absolute inset-0 -z-10 velo-grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-8">
        <div className="animate-velo-rise text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
            <Sparkles className="size-3.5 text-primary" />
            Now piloting in Bengaluru neighborhoods
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Your Neighborhood{' '}
            <span className="text-primary">Marketplace</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            Connecting local vendors and customers through instant discovery,
            direct communication, and reliable delivery.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start sm:justify-center">
            <Button
              size="lg"
              className="group w-full rounded-full px-7 text-base font-semibold sm:w-auto"
              asChild
            >
              <a href="#waitlist">
                Join Waitlist
                <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full px-6 text-base font-semibold sm:w-auto"
              asChild
            >
              <a href="#how">
                <PlayCircle className="mr-1 size-5" />
                See How It Works
              </a>
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 lg:mx-0">
            {[
              ['9 min', 'Avg delivery'],
              ['1,200+', 'Vendors waitlisted'],
              ['8', 'Categories live'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl font-extrabold text-foreground">{v}</dt>
                <dd className="text-xs font-medium text-muted-foreground">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <AppMockup />
        </div>
      </div>
    </section>
  )
}
