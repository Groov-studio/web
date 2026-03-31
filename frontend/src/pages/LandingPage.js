import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ValueSection from "@/components/ValueSection";
import HowItWorks from "@/components/HowItWorks";
import ProgramsSection from "@/components/ProgramsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div data-testid="landing-page" className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ValueSection />
      <HowItWorks />
      <ProgramsSection />
      <TestimonialsSection />
      <FAQSection />
      <BookingSection />
      <Footer />
    </div>
  );
}
