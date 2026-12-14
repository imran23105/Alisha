import {
  ConditionsSection,
  CtaSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
  ResourcesSection,
  TrustSection,
} from "../components/home";

/**
 * HealthSakhi AI Landing Homepage.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ConditionsSection />
      <ResourcesSection />
      <CtaSection />
    </>
  );
}
