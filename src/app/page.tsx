import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { NewsSection } from '@/components/sections/NewsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { NewsletterPromo } from '@/components/sections/NewsletterPromo';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="w-full flex-grow">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <NewsSection />
        <ContactSection />
        <NewsletterPromo />
      </main>
      <Footer />
    </>
  );
}

