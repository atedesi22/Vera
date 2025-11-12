// src/components/home/HeroSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa'; // Exemple d'icône pour les points clés

const HeroSection = () => {
  return (
    <section className="relative bg-vera-bg-light dark:bg-gray-900 md:h-[600px] flex items-center justify-center py-16 md:py-0 transition-colors duration-300">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center md:space-x-12">
        {/* Image - Côté gauche sur desktop, peut être plus petit ou en haut sur mobile */}
        <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img 
            src="/hero-image.jpg" // L'image que vous m'avez donnée
            alt="Couple reading a book" 
            className="rounded-lg shadow-lg w-full max-w-md md:max-w-none"
          />
        </div>

        {/* Contenu textuel - Côté droit sur desktop, en dessous sur mobile */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <img src="/vera-logo-full.png" alt="Vera Logo" className="h-12 mx-auto md:mx-0 mb-4" /> {/* Logo complet si vous en avez un avec texte */}
          <h1 className="font-poppins text-4xl md:text-5xl font-bold text-vera-text-dark dark:text-gray-100 leading-tight mb-4">
            Vera: Find Your True Connection
          </h1>
          <p className="font-lato text-lg md:text-xl text-vera-text-dark dark:text-gray-300 mb-6">
            Where conversations blossom into meaningful relationships.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-center md:justify-start text-vera-text-dark dark:text-gray-300">
              <FaCheckCircle className="text-vera-primary mr-2" />
              <span className="font-lato">Quality Over Quantity: Curated daily matches.</span>
            </div>
            <div className="flex items-center justify-center md:justify-start text-vera-text-dark dark:text-gray-300">
              <FaCheckCircle className="text-vera-primary mr-2" />
              <span className="font-lato">No More Ghosting: Build trust with accountability.</span>
            </div>
            <div className="flex items-center justify-center md:justify-start text-vera-text-dark dark:text-gray-300">
              <FaCheckCircle className="text-vera-primary mr-2" />
              <span className="font-lato">Deeper Conversations: Connect through shared passions.</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/signup" className="px-8 py-3 bg-vera-primary hover:bg-green-700 text-white font-bold rounded-md shadow-lg transition duration-200">
              Join Vera Today
            </Link>
            <Link to="/how-it-works" className="px-8 py-3 border border-vera-primary text-vera-primary dark:text-gray-300 dark:border-gray-300 hover:bg-vera-primary hover:text-white rounded-md transition duration-200">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;