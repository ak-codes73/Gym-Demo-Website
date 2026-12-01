import { HeroSection } from '../components/home/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { GallerySection } from '../components/home/GallerySection';
import { PricingSection } from '../components/home/PricingSection';
import { ContactSection } from '../components/home/ContactSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
