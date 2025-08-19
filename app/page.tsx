import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { ImpactSection } from "@/components/impact-section"
import { OpportunitiesSection } from "@/components/opportunities-section"
import { CommunitySection } from "@/components/community-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"


export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white ">
      <Header />
      <div className="bg-white">
        <HeroSection />
      </div>
      <div className="bg-gradient-to-br from-gray-50 to-gray-100/50">
        <AboutSection />
      </div>
      <div className="bg-white">
        <ProblemSolutionSection />
      </div>
      <div className="bg-gradient-to-br from-pea-green/5 via-white to-pea-green/10">
        <ImpactSection />
      </div>
      <div className="bg-gradient-to-br from-gray-50 to-white">
        <OpportunitiesSection />
      </div>
      <div className="bg-gradient-to-br from-pea-yellow/5 via-white to-pea-yellow/10">
        <CommunitySection />
      </div>
      <div className="bg-white">
        <ContactSection />
      </div>
      <div className="bg-gradient-to-br from-pea-green to-pea-green/90">
        <Footer />
      </div>
    </main>
  )
}
