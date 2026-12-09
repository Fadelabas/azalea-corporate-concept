import { HomeHero } from '@/components/home/HomeHero'
import { HomeIntro } from '@/components/home/HomeIntro'
import { CollectionsShowcase } from '@/components/home/CollectionsShowcase'
import { ExperienceStory } from '@/components/home/ExperienceStory'
import { ShowroomsSection } from '@/components/home/ShowroomsSection'
import { BrandsMarquee } from '@/components/home/BrandsMarquee'
import { ServicesSection } from '@/components/home/ServicesSection'
import { BusinessCareers } from '@/components/home/BusinessCareers'
import { ShopOnlineBand } from '@/components/ui/ShopOnlineBand'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { home } from '@/content/home'

export default function Home() {
  const c = useContent(home)
  usePageMeta(c.meta)

  return (
    <>
      <HomeHero />
      <HomeIntro />
      <CollectionsShowcase />
      <ExperienceStory />
      <ShowroomsSection />
      <BrandsMarquee />
      <ServicesSection />
      <BusinessCareers />
      <ShopOnlineBand />
    </>
  )
}
