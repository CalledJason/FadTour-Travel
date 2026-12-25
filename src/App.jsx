import { useState } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import HeroSection from './components/sections/HeroSection.jsx';
import AboutSection from './components/sections/AboutSection.jsx';
import ToursSection from './components/sections/ToursSection.jsx';
import ServicesSection from './components/sections/ServicesSection.jsx';
import GallerySection from './components/sections/GallerySection.jsx';
import TestimonialsSection from './components/sections/TestimonialsSection.jsx';
import ContactSection from './components/sections/ContactSection.jsx';
import TourDetailModal from './components/overlays/TourDetailModal.jsx';
import ServiceDetailModal from './components/overlays/ServiceDetailModal.jsx';
import GalleryLightbox from './components/overlays/GalleryLightbox.jsx';
import WaveDivider from './components/ui/WaveDivider.jsx';
import { GALLERY_ITEMS } from './data/socialProof.js';

const CUSTOM_PACKAGE_OPTION = 'Custom Trip / Belum Memilih Paket';

export default function App() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [preselectedPackage, setPreselectedPackage] = useState('');

  const scrollToContact = () => {
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleInquireTour = (tourTitle) => {
    setPreselectedPackage(tourTitle);
    setSelectedTour(null);
    scrollToContact();
  };

  const handleInquireService = (service) => {
    if (service?.id === 'custom-itinerary') {
      setPreselectedPackage(CUSTOM_PACKAGE_OPTION);
    }
    setSelectedService(null);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar />

      <main>
        <HeroSection onSelectTour={setSelectedTour} />

        <WaveDivider topColor="#091d3a" bottomColor="#ffffff" />
        <AboutSection />

        <WaveDivider topColor="#ffffff" bottomColor="#f7f9fc" flip />
        <ToursSection onSelectTour={setSelectedTour} />

        <WaveDivider topColor="#f7f9fc" bottomColor="#ffffff" variant="gentle" />
        <ServicesSection onSelectService={setSelectedService} />

        <WaveDivider topColor="#ffffff" bottomColor="#f7f9fc" flip />
        <GallerySection onOpenLightbox={setLightboxIndex} />

        <WaveDivider topColor="#f7f9fc" bottomColor="#ffffff" />
        <TestimonialsSection />

        <WaveDivider topColor="#ffffff" bottomColor="#091d3a" flip />
        <ContactSection preselectedPackage={preselectedPackage} />

        <WaveDivider topColor="#091d3a" bottomColor="#061327" variant="gentle" />
      </main>

      <Footer />

      {/* Overlays / Modals */}
      <TourDetailModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onInquireTour={handleInquireTour}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquireService={handleInquireService}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}