// src/components/common/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMoon, FaSun, FaUserCircle, FaSignOutAlt, FaCog, FaTachometerAlt } from 'react-icons/fa'; // Icônes pour le header

const Header = ({ isLoggedIn, setIsLoggedIn, isDarkMode, setIsDarkMode }) => {
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // Logique pour sauvegarder la préférence de mode sombre si nécessaire
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    // Logique de déconnexion réelle
  };

  return (
    <header className="bg-vera-bg-light dark:bg-gray-900 shadow-sm py-4 px-8 flex justify-between items-center transition-colors duration-300">
      <Link to="/" className="flex items-center space-x-2">
        <img src="/vera-logo.png" alt="Vera Logo" className="h-8" /> {/* Assurez-vous d'avoir votre logo ici */}
        <span className="font-poppins text-xl font-bold text-vera-primary dark:text-vera-secondary">Vera</span>
      </Link>

      <nav className="flex items-center space-x-6">
        <Link to="/how-it-works" className="text-vera-text-dark dark:text-gray-300 hover:text-vera-primary dark:hover:text-vera-secondary font-lato">How It Works</Link>
        <Link to="/premium" className="text-vera-text-dark dark:text-gray-300 hover:text-vera-primary dark:hover:text-vera-secondary font-lato">Premium</Link>
        
        {isLoggedIn ? (
          <div className="relative group">
            <FaUserCircle className="text-2xl text-vera-primary dark:text-vera-secondary cursor-pointer" />
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="px-4 py-2 text-sm text-vera-text-dark dark:text-gray-200 border-b border-vera-border-light dark:border-gray-700">
                <p className="font-bold">Mon Profil</p> {/* Afficher le nom de l'utilisateur ici */}
              </div>
              <Link to="/dashboard" className="flex items-center px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                <FaTachometerAlt className="mr-2" /> Dashboard
              </Link>
              <Link to="/settings" className="flex items-center px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                <FaCog className="mr-2" /> Paramètres
              </Link>
              <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-vera-error hover:bg-gray-100 dark:hover:bg-gray-700">
                <FaSignOutAlt className="mr-2" /> Déconnexion
              </button>
            </div>
          </div>
        ) : (
          <Link to="/login" className="px-4 py-2 bg-vera-primary hover:bg-green-700 text-white rounded-md font-lato transition duration-200">Sign In</Link>
        )}
        
        <button onClick={toggleDarkMode} className="text-xl text-vera-text-dark dark:text-gray-300 hover:text-vera-secondary">
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </nav>
    </header>
  );
};

export default Header;