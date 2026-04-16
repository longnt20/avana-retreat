import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import GallerySection from './components/GallerySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import Accomodation from './components/Accomodation';
import CuisineSection from './components/CuisineSection';
import SpaSection from './components/SpaSection';
import Experience from './components/Experience';
import HighlightSection from './components/HighlightSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <GallerySection />
      <Accomodation />
      <CuisineSection />
      <SpaSection />
      <Experience />
      <HighlightSection />
      <CTASection />
      
      <Footer />
    </div>
  );
};

export default App;