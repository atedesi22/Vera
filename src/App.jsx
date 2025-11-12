// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
// import PremiumPage from './pages/PremiumPage'; // Exemple de page future
import LoginPage from './pages/LoginPage';     // Exemple de page future
import SignupPage from './pages/SignupPage';   // <-- Importez SignupPage
import EmailVerificationPage from './pages/EmailVerificationPage'; // <-- Importez
import SermentPage from './pages/SermentPage'; 
import ProfileCreationPage from './pages/ProfileCreationPage';
// import PremiumPage from './pages/PremiumPage';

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
          <Route 
            path="/login" 
            element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} 
          />
          <Route 
            path="/signup" 
            element={<SignupPage />} // SignupPage n'a pas besoin de setIsLoggedIn directement ici
          />
          <Route path="/verify-email" element={<EmailVerificationPage />} /> {/* <-- Nouvelle Route */}
          {/* Autres routes */}
            <Route path="/onboarding/profile-creation" element={<ProfileCreationPage />} /> {/* <-- Nouvelle Route */}
          {/* <Route path="/premium" element={<PremiumPage />} /> */}
          <Route path="/serment" element={<SermentPage />} /> {/* Route pour le serment */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;