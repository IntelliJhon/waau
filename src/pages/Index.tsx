import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import UnifiedPlatform from "@/components/UnifiedPlatform";
import AgentsSection from "@/components/AgentsSection";
import Services from "@/components/Services";
import Integrations from "@/components/Integrations";
import Features from "@/components/Features";
import WhyWaau from "@/components/WhyWaau";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBy />
      <UnifiedPlatform />
      <AgentsSection />
      <Services />
      <Integrations />
      <Features />
      <WhyWaau />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
