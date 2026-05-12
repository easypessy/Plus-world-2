import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import FeaturedSlider from './components/FeaturedSlider';
import ListingsSection from './components/ListingsSection';
import InvestorPortal from './components/InvestorPortal';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import TourModal from './components/TourModal';
import PropertyDetailModal from './components/PropertyDetailModal';
import StickyTourButton from './components/StickyTourButton';
import type { Property } from './data/properties';

export default function App() {
  const [tourOpen, setTourOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleViewDetails = useCallback((property: Property) => {
    setSelectedProperty(property);
  }, []);

  const handleTourClick = useCallback(() => {
    setTourOpen(true);
  }, []);

  return (
    <div className="min-h-screen" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onTourClick={handleTourClick}
      />

      {/* Hero */}
      <HeroSection
        onTourClick={handleTourClick}
        onNavigate={scrollToSection}
      />

      {/* Stats Bar */}
      <StatsSection />

      {/* Featured Slider */}
      <FeaturedSlider
        onViewDetails={handleViewDetails}
        onTourClick={handleTourClick}
      />

      {/* Listings */}
      <ListingsSection
        onViewDetails={handleViewDetails}
        onTourClick={handleTourClick}
      />

      {/* Investor Portal */}
      <InvestorPortal
        onTourClick={handleTourClick}
      />

      {/* About */}
      <AboutSection />

      {/* Footer */}
      <Footer
        onNavigate={scrollToSection}
        onTourClick={handleTourClick}
      />

      {/* Sticky Tour Button */}
      <StickyTourButton onClick={handleTourClick} />

      {/* Tour Modal */}
      <TourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
      />

      {/* Property Detail Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onTourClick={handleTourClick}
      />
    </div>
  );
}
