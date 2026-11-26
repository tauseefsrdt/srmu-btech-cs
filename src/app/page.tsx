import SiteHeader from '@/components/SiteHeader'
import HeroSection from '@/components/sections/HeroSection'
import SpecializationSection from '@/components/SpecializationSection'
import ScholarshipSection from '@/components/sections/ScholarshipSection'
import ProgramsSection from '@/components/sections/ProgramsSection'
import LtSection from '@/components/sections/LtSection'
import ResearchSection from '@/components/sections/ResearchSection'
import RecruitersSection from '@/components/sections/RecruitersSection'
import AlumniSection from '@/components/sections/AlumniSection'
import HowToApplySection from '@/components/sections/HowToApplySection'
import CampusLifeSection from '@/components/sections/CampusLifeSection'
import ClosingSection from '@/components/sections/ClosingSection'
import SiteFooter from '@/components/SiteFooter'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <SpecializationSection />
        <ScholarshipSection />
        <ProgramsSection />
        <LtSection />
        <ResearchSection />
        <RecruitersSection />
        <AlumniSection />
        <HowToApplySection />
        <CampusLifeSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  )
}
