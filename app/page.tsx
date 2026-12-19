import { SiteShell } from "@/components/site-shell"
import { HeroSection } from "@/components/hero-section"
import { CollectionGrid } from "@/components/collection-grid"
import { HeritageSection } from "@/components/heritage-section"

export default function Home() {
  return (
    <SiteShell darkHero>
      <HeroSection />
      <CollectionGrid />
      <HeritageSection />
    </SiteShell>
  )
}
