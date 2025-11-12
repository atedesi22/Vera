// src/components/common/MobileNavbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCompass, FaComments, FaHeart, FaUserCircle } from 'react-icons/fa'; // Icônes pour la navbar

const MobileNavbar = ({ isLoggedIn }) => {
  return (
    <nav className="bg-vera-primary dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 flex justify-around items-center h-16 transition-colors duration-300">
      <Link to="/" className="flex flex-col items-center text-white hover:text-vera-secondary transition-colors duration-200">
        <FaCompass className="text-xl" />
        <span className="text-xs mt-1">Découvrir</span>
      </Link>
      <Link to="/messages" className="flex flex-col items-center text-white hover:text-vera-secondary transition-colors duration-200">
        <FaComments className="text-xl" />
        <span className="text-xs mt-1">Messages</span>
      </Link>
      <Link to="/matches" className="flex flex-col items-center text-white hover:text-vera-secondary transition-colors duration-200">
        <FaHeart className="text-xl" />
        <span className="text-xs mt-1">Matchs</span>
      </Link>
      <Link to={isLoggedIn ? "/profile" : "/login"} className="flex flex-col items-center text-white hover:text-vera-secondary transition-colors duration-200">
        <FaUserCircle className="text-xl" />
        <span className="text-xs mt-1">Profil</span>
      </Link>
    </nav>
  );
};

export default MobileNavbar;