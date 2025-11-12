// src/components/common/MobileHeader.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaMoon, FaSun, FaUserCircle, FaSignOutAlt, FaCog, FaTachometerAlt, FaTimes } from 'react-icons/fa';

const MobileHeader = ({ isLoggedIn, setIsLoggedIn, isDarkMode, setIsDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); // Pour le menu utilisateur mobile

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsUserMenuOpen(false); // Fermer le menu après déconnexion
  };

  return (
    <header className="bg-vera-primary dark:bg-gray-900 py-3 px-4 flex justify-between items-center shadow-md">
      <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white text-2xl">
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <Link to="/" className="flex items-center space-x-2">
        <img src="/vera-logo.png" alt="Vera Logo" className="h-7" />
        <span className="font-poppins text-lg font-bold text-white">Vera</span>
      </Link>

      <div className="flex items-center space-x-4">
        <button onClick={toggleDarkMode} className="text-white text-xl">
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>

        <div className="relative">
          <FaUserCircle 
            className="text-white text-2xl cursor-pointer" 
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} 
          />
          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 z-10">
              {isLoggedIn ? (
                <>
                  <div className="px-4 py-2 text-sm text-vera-text-dark dark:text-gray-200 border-b border-vera-border-light dark:border-gray-700">
                    <p className="font-bold">Mon Profil</p>
                  </div>
                  <Link to="/dashboard" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <FaTachometerAlt className="mr-2" /> Dashboard
                  </Link>
                  <Link to="/settings" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <FaCog className="mr-2" /> Paramètres
                  </Link>
                  <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-vera-error hover:bg-gray-100 dark:hover:bg-gray-700">
                    <FaSignOutAlt className="mr-2" /> Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsUserMenuOpen(false)} className="block px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Connexion
                  </Link>
                  <Link to="/signup" onClick={() => setIsUserMenuOpen(false)} className="block px-4 py-2 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Inscription
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Menu burger latéral */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMenuOpen(false)}>
          <nav className="fixed left-0 top-0 h-full w-64 bg-vera-bg-light dark:bg-gray-800 shadow-lg py-4 z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex justify-end px-4 mb-4">
                <button onClick={() => setIsMenuOpen(false)} className="text-vera-text-dark dark:text-gray-200 text-2xl">
                    <FaTimes />
                </button>
            </div>
            <Link to="/how-it-works" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">How It Works</Link>
            <Link to="/premium" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-vera-text-dark dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Premium</Link>
            {/* Ajoutez d'autres liens de navigation si nécessaire */}
          </nav>
        </div>
      )}
    </header>
  );
};

export default MobileHeader;