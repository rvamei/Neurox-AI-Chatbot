import Navbar              from '../../components/Navbar/Navbar';
import Footer              from '../../components/Footer/Footer';
import HeroSection         from './sections/HeroSection';
import StepsSection        from './sections/StepsSection';
import FeaturesSection     from './sections/FeaturesSection';
import WorkflowSection     from './sections/WorkflowSection';
import BenefitSection      from './sections/BenefitSection';
import UseCasesSection     from './sections/UseCasesSection';
import ProductivitySection from './sections/ProductivitySection';
import QuoteSection        from './sections/QuoteSection';
import PricingSection      from './sections/PricingSection';
import CTASection          from './sections/CTASection';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StepsSection />
        <FeaturesSection />
        <WorkflowSection />
        <BenefitSection />
        <UseCasesSection />
        <ProductivitySection />
        <QuoteSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}