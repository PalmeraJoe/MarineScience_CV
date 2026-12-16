import dynamic from "next/dynamic";
import AquariumOverlay from "@/components/layout/AquariumOverlay";
import AquariumSection from "@/components/layout/AquariumSection";
import HomeEffects from "@/components/layout/HomeEffects";
import OceanBackground from "@/components/layout/OceanBackground";
import OceanBootScreen from "@/components/layout/OceanBootScreen";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import ProfessionalHeroSection from "@/components/sections/ProfessionalHeroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import DiveVideoSection from "@/components/sections/DiveVideoSection";
import BalizaDemoSection from "@/components/sections/BalizaDemoSection";
import TFM2ShowcaseSection from "@/components/sections/TFM2ShowcaseSection";
import GoalsSection from "@/components/sections/GoalsSection";

const TrajectorySection = dynamic(
  () => import("@/components/sections/TrajectorySection"),
  { loading: () => <div id="trayectoria" className="min-h-[30vh]" /> }
);

const TFMFindingsSection = dynamic(
  () => import("@/components/sections/TFMFindingsSection"),
  { loading: () => <div className="min-h-[30vh]" /> }
);

const TFMResearchSection = dynamic(
  () => import("@/components/sections/TFMResearchSection"),
  { loading: () => <div id="tfm-graficos" className="min-h-[40vh]" /> }
);

export default function HomePage() {
  return (
    <>
      <OceanBackground />
      <HomeEffects />
      <AquariumOverlay />
      <OceanBootScreen />

      <main className="aquarium-sphere relative min-h-screen overflow-x-hidden">
        <SiteNav />

        <div className="page-axis page-axis-stack lang-flip-content">
          <ProfessionalHeroSection />

          <AquariumSection>
            <TrajectorySection />
          </AquariumSection>

          <AquariumSection>
            <SkillsSection />
          </AquariumSection>

          <AquariumSection>
            <DiveVideoSection />
          </AquariumSection>

          <AquariumSection>
            <TFM2ShowcaseSection />
          </AquariumSection>

          <AquariumSection>
            <BalizaDemoSection />
          </AquariumSection>

          <AquariumSection>
            <GoalsSection />
          </AquariumSection>

          <AquariumSection>
            <TFMFindingsSection />
          </AquariumSection>

          <AquariumSection flat>
            <div id="tfm-graficos">
              <TFMResearchSection />
            </div>
          </AquariumSection>

          <SiteFooter />
        </div>
      </main>
    </>
  );
}
