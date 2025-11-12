// src/components/home/PhilosophySection.jsx
import React from 'react';
import { FaFileSignature, FaHourglassHalf, FaBookOpen, FaArrowsAltH } from 'react-icons/fa'; // Icônes pour la philosophie

const PhilosophySection = () => {
  const philosophies = [
    {
      icon: <FaFileSignature className="text-5xl text-vera-primary mb-4" />,
      title: "Le Serment de Vera",
      description: "Un engagement clair pour des interactions respectueuses et honnêtes."
    },
    {
      icon: <FaHourglassHalf className="text-5xl text-vera-primary mb-4" />,
      title: "Slow Dating",
      description: "Moins de profils, plus d'attention pour des connexions authentiques."
    },
    {
      icon: <FaBookOpen className="text-5xl text-vera-primary mb-4" />,
      title: "Profondeur Culturelle",
      description: "Matchs basés sur vos passions et centres d'intérêt partagés."
    },
    {
      icon: <FaArrowsAltH className="text-5xl text-vera-primary mb-4" />,
      title: "Matchs d'Intention",
      description: "Soyez clair sur ce que vous cherchez pour un alignement parfait."
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-poppins text-3xl md:text-4xl font-bold text-vera-text-dark dark:text-gray-100 mb-10">
          Vera Philosophie / Comment ça Marche
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {philosophies.map((phil, index) => (
            <div key={index} className="flex flex-col items-center p-6 rounded-lg shadow-md bg-vera-bg-light dark:bg-gray-700">
              {phil.icon}
              <h3 className="font-poppins text-xl font-semibold text-vera-text-dark dark:text-gray-100 mb-2">{phil.title}</h3>
              <p className="font-lato text-vera-text-dark dark:text-gray-300">{phil.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;