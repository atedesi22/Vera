// src/pages/HomePage.jsx
import React from 'react';
import '../index.css';
import Header from '../components/common/Header';
import HeroSection from '../components/home/HeroSection';
import PhilosophySection from '../components/home/PhilosophySection';
// import FeaturesSection from '../components/home/FeaturesSection';
// import TestimonialsSection from '../components/home/TestimonialsSection';
// import PremiumCTASection from '../components/home/PremiumCTASection';
// import Footer from '../components/common/Footer';
import MobileNavbar from '../components/common/MobileNavbar'; // Pour le mobile
import MobileHeader from '../components/common/MobileHeader';


const HomePage = ({ isLoggedIn, setIsLoggedIn, isDarkMode, setIsDarkMode }) => {
  return (
    <div className="bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300">
      {/* Header Desktop */}
      <div className="hidden md:block">
        <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </div>

      {/* Header Mobile (similaire au header mais plus compact) */}
      <div className="md:hidden">
        <MobileHeader isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </div>

      <main>
        <HeroSection />
        <PhilosophySection />
        {/* <FeaturesSection />
        <TestimonialsSection />
        <PremiumCTASection /> */}
      </main>

      {/* <Footer /> */}

      {/* Mobile Navbar - toujours visible en bas sur mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <MobileNavbar isLoggedIn={isLoggedIn} />
      </div>
    </div>
  );
};

export default HomePage;