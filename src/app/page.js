import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import WeddingSection from '@/components/WeddingSection';
import GalleryGrid from '@/components/GalleryGrid';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <TestimonialCarousel />
      <WeddingSection />
      <GalleryGrid />
      <ContactForm />
    </>
  );
}
