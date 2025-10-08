import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/hero"
import { ServiceCards } from "@/components/service-cards"
import { Pricing } from "@/components/pricing"
import { Gallery } from "@/components/gallery"
import { Coverage } from "@/components/coverage"
import { ContactCTA } from "@/components/contact-cta"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <ServiceCards />
      <Pricing />
      <Gallery />
      <Coverage />
      <ContactCTA />
      <SiteFooter />
    </main>
  )
}
