import LandingHero from "@/app/_components/LandingHero";
import LandingFeaturedSkills from "@/app/_components/LandingFeaturedSkills";
import LandingFooter from "@/app/_components/LandingFooter";
import LandingHowItWorks from "./_components/LandingHowItWorks";

export default function SkillVaultPage() {
  return (
    <>
      <LandingHero />
      <LandingHowItWorks />
      <LandingFeaturedSkills />

      <LandingFooter />
    </>
  );
}
