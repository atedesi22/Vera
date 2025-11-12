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
import PremiumPage from './pages/VeraGoldPage';
import DiscoveryPage from './pages/DiscoveryPage'; // <-- Importez
import ProfileDetailPage from './pages/ProfileDetailPage'; // <-- Importez
import MatchesPage from './pages/MatchesPage'; // <-- Importez
import ChatPage from './pages/ChatPage'; // <-- Importez
import DatePlanningPage from './pages/DatePlanningPage'; // <-- À créer
import DateStatusPage from './pages/DateStatusPage'; // <-- À créer
import TermsOfServicePage from './pages/TermsOfServicePage'; // <-- Importez
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'; // <-- Importez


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
            path="/dashboard" // Ou une autre route comme /app-home
            element={isLoggedIn ? <DiscoveryPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} 
          /> 
          <Route path="/profile/:id" element={<ProfileDetailPage />} /> {/* Page pour voir le profil complet d'un match */}
          
            <Route path="/dashboard" element={isLoggedIn ? <DiscoveryPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/profile/:id" element={<ProfileDetailPage />} />
          <Route path="/matches" element={isLoggedIn ? <MatchesPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} /> {/* <-- Nouvelle Route */}
          <Route path="/chat/:matchId" element={isLoggedIn ? <ChatPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} /> {/* <-- Nouvelle Route */}
          {/* Les modals sont inclus dans d'autres pages (ex: DiscoveryPage) */}

          <Route 
            path="/signup" 
            element={<SignupPage />} // SignupPage n'a pas besoin de setIsLoggedIn directement ici
          />
          <Route path="/verify-email" element={<EmailVerificationPage />} /> {/* <-- Nouvelle Route */}
          {/* Autres routes */}
          <Route path="/terms" element={<TermsOfServicePage />} /> {/* <-- Nouvelle Route */}
          <Route path="/privacy" element={<PrivacyPolicyPage />} /> {/* <-- Nouvelle Route */}
          <Route path="/chat/:matchId" element={isLoggedIn ? <ChatPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/date-program/:matchId" element={isLoggedIn ? <DatePlanningPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} /> {/* <-- Nouvelle Route */}
          <Route path="/date-program/:matchId" element={isLoggedIn ? <DatePlanningPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} /> 
          <Route path="/date-status/:matchId" element={isLoggedIn ? <DateStatusPage /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />} /> {/* <-- Nouvelle Route */}
          <Route path="/onboarding/profile-creation" element={<ProfileCreationPage />} /> {/* <-- Nouvelle Route */}
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/serment" element={<SermentPage />} /> {/* Route pour le serment */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;