import Hero from "@/components/Hero"
import TrustedBy from "@/components/TrustedBy"
import Stats from "@/components/Stats"
import HowItWorks from "@/components/HowItWorks"
import Features from "@/components/Features"
import DashboardPreview from "@/components/DashboardPreview"
import Pricing from "@/components/Pricing"
import Footer from "@/components/Footer"

export const metadata = {
  title: "SEO.LeadsKe.Pro - Complete SEO Command Center for Kenya & Beyond",
  description:
    "All-in-one SEO platform: Keyword research, rank tracking, on-page audits, content strategy, backlink analysis, local SEO & competitor tracking. Dominate search rankings.",
  keywords: "SEO Kenya, keyword research, rank tracking, SEO audit, backlink analysis, local SEO, competitor tracking",
}

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <TrustedBy />
      <Stats />
      <HowItWorks />
      <Features />
      <DashboardPreview />
      <Pricing />
      <Footer />
    </main>
  )
}
