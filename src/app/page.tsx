import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { CredentialStrip } from "@/components/CredentialStrip";
import { AboutPhilosophy } from "@/components/AboutPhilosophy";
import { NoticeBoard } from "@/components/NoticeBoard";
import { AcademicExcellence } from "@/components/AcademicExcellence";
import { TopPerformers } from "@/components/TopPerformers";
import { CampusFacilities } from "@/components/CampusFacilities";
import { LeadershipSection } from "@/components/LeadershipSection";
import { GallerySection } from "@/components/GallerySection";
import { FaqSection } from "@/components/FaqSection";
import { AdmissionsContact } from "@/components/AdmissionsContact";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { PreviewModalProvider } from "@/components/PreviewModal";

export default function HomePage() {
  return (
    <PreviewModalProvider>
      <div className="min-h-screen bg-background pb-[4.5rem] sm:pb-0">
        <SiteHeader />
        <main className="relative z-0">
          <HeroSection />
          <CredentialStrip />
          <AboutPhilosophy />
          <TopPerformers />
          <AcademicExcellence />
          <CampusFacilities />
          <LeadershipSection />
          <GallerySection />
          <FaqSection />
          <NoticeBoard />
          <AdmissionsContact />
        </main>
        <SiteFooter />
        <MobileActionBar />
      </div>
    </PreviewModalProvider>
  );
}
