import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { ProblemSection } from '@/components/problem-section'
import { SolutionSection } from '@/components/solution-section'
import { MapSection } from '@/components/map-section'
import { HowItWorks } from '@/components/how-it-works'
import { FeaturesSection } from '@/components/features-section'
import { VendorDashboard } from '@/components/vendor-dashboard'
import { MarketSection } from '@/components/market-section'
import { RoadmapSection } from '@/components/roadmap-section'
import { Testimonials } from '@/components/testimonials'
import { VisionTeam } from '@/components/vision-team'
import { WaitlistCta } from '@/components/waitlist-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <MapSection />
      <HowItWorks />
      <FeaturesSection />
      <VendorDashboard />
      <MarketSection />
      <RoadmapSection />
      <Testimonials />
      <VisionTeam />
      <WaitlistCta />
      <SiteFooter />
    </main>
  )
}
