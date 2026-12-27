import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import AquaticWorld from '@/components/sections/AquaticWorld'
import BabyFishExperience from '@/components/sections/BabyFishExperience'
import BreedingJourney from '@/components/sections/BreedingJourney'
import FarmGallery from '@/components/sections/FarmGallery'
import FarmIntroduction from '@/components/sections/FarmIntroduction'
import HeroExperience from '@/components/sections/HeroExperience'
import OurFishSection from '@/components/sections/OurFishSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import ScrollDepthRail from '@/components/ui/ScrollDepthRail'

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <ScrollDepthRail />

      <main className="flex-1">
        <HeroExperience />
        <FarmIntroduction />
        <AquaticWorld />
        <OurFishSection />
        <BabyFishExperience />
        <BreedingJourney />
        <FarmGallery />
        <WhyChooseUs />
      </main>

      <Footer />
    </div>
  )
}
