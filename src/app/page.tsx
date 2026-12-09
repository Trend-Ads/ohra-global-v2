import CategoryDoodles from "@/components/CategoryDoodles";
import AboutSection from "@/components/AboutSection";
import BotanicalTeamSection from "@/components/BotanicalTeamSection";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import FloatingNavbar from "@/components/FloatingNavbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import TeamSection from "@/components/TeamSection";
import PricingPlansSection from "@/components/PricingPlansSection";
import PropertiesStrip from "@/components/PropertiesStrip";
import ScrollReveals from "@/components/ScrollReveals";
import ServicesSection from "@/components/ServicesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F6F2]">
      <ScrollReveals />
      <FloatingNavbar />
      <HeroSection />
      <AboutSection />
      <CategoryDoodles />
      <ServicesSection />
      <PricingPlansSection />
      <BotanicalTeamSection />
      <TeamSection />
      <PropertiesStrip />
      <FaqSection />
      <ContactSection />
      <FooterSection />
      <FloatingWhatsApp />
    </main>
  );
}
