import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { Hero } from '@/components/sections/Hero';
import { FeaturedExperiences } from '@/components/sections/FeaturedExperiences';
import { SpecialRecommendations } from '@/components/sections/SpecialRecommendations';
import { Collections } from '@/components/sections/Collections';
import { LatestDiscoveries } from '@/components/sections/LatestDiscoveries';
import { PopularDestinations } from '@/components/sections/PopularDestinations';
import { Categories } from '@/components/sections/Categories';
import { MostExplored } from '@/components/sections/MostExplored';
import { ContinueExploring } from '@/components/sections/ContinueExploring';

export function Home() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar transparentAtTop />
      <main>
        <Hero />

        <FeaturedExperiences />
        <SpecialRecommendations />
        <Collections />
        <LatestDiscoveries />
        <PopularDestinations />
        <Categories />
        <MostExplored />
        <ContinueExploring />
      </main>
      <Footer />
    </div>
  );
}
