import SiteHeader from '@/components/SiteHeader'
import FormScrollHandler from '@/components/FormScrollHandler'
import HeroSection from '@/components/sections/HeroSection'
import BranchMatchSection from '@/components/sections/BranchMatchSection'
import ScholarshipSection from '@/components/sections/ScholarshipSection'
import ProgramsSection from '@/components/sections/ProgramsSection'
import LabsSection from '@/components/sections/LabsSection'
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
      <FormScrollHandler />
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <BranchMatchSection />
        <ScholarshipSection />
        <ProgramsSection />
        <LabsSection />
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
