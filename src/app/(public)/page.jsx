import HeroSection from "@/components/home/hero-section";
import HowItWorks from "@/components/home/how-it-works";
import BloodGroupsSection from "@/components/home/blood-groups-section";
import FeaturedRequests from "@/components/home/featured-requests";
import CTASection from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <BloodGroupsSection />
      <FeaturedRequests />
      <CTASection />
    </>
  );
}
