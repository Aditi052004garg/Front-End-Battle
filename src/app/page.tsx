import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import WorkflowSection from '../components/WorkflowSection';
import FeaturesSection from '../components/FeaturesSection';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-grow">
        <HeroSection />
        <WorkflowSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
