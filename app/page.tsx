import { SiteHeader } from '@/components/straf/site-header'
import { Hero } from '@/components/straf/hero'
import { Problem } from '@/components/straf/problem'
import { Solution } from '@/components/straf/solution'
import { HowItWorks } from '@/components/straf/how-it-works'
import { Benefits } from '@/components/straf/benefits'
import { Technology } from '@/components/straf/technology'
import { Audience } from '@/components/straf/audience'
import { Differentiators } from '@/components/straf/differentiators'
import { CTA } from '@/components/straf/cta'
import { SiteFooter } from '@/components/straf/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Benefits />
        <Technology />
        <Audience />
        <Differentiators />
        <CTA />
      </main>
      <SiteFooter />
    </>
  )
}
