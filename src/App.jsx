// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PremiumPage from './pages/PremiumPage'; // Exemple de page future
import LoginPage from './pages/LoginPage';     // Exemple de page future

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simule l'état de connexion
  const [isDarkMode, setIsDarkMode] = useState(false); // Simule le mode sombre

  return (
    <Router>
      <div className={`${isDarkMode ? 'dark' : ''} min-h-screen font-lato`}>
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                isLoggedIn={isLoggedIn} 
                setIsLoggedIn={setIsLoggedIn} 
                isDarkMode={isDarkMode} 
                setIsDarkMode={setIsDarkMode} 
              />
            } 
          />
          {/* Autres routes */}
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;