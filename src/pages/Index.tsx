import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ExampleSection from "@/components/ExampleSection";
import ImpactSection from "@/components/ImpactSection";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <div id="problem"><ProblemSection /></div>
      <SolutionSection />
      <HowItWorksSection />
      <ExampleSection />
      <div id="impact"><ImpactSection /></div>
      <div id="team"><TeamSection /></div>
      <Footer />
    </div>
  );
};

export default Index;
