// src/pages/SignupPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUser, FaArrowRight } from 'react-icons/fa'; 
import SignupForm from '../components/auth/SignupForm'; 

const SignupPage = () => {
    const navigate = useNavigate();
    
    // Vous pouvez déplacer la logique d'inscription dans un hook personnalisé ou la laisser ici.
    const handleSignup = (formData) => {
        console.log("Données d'inscription :", formData);
        // Ici, vous feriez l'appel API à votre backend Laravel
        
        // Après une inscription réussie, redirigez vers la page du Serment de Vera
        navigate('/serment'); 
    };

    return (
        <div className="min-h-screen flex bg-vera-bg-light dark:bg-gray-900 transition-colors duration-300">
            
            {/* Colonne de Gauche : Formulaire (Visible sur tous les écrans) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12">
                <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl">
                    
                    <div className="text-center mb-8">
                        <img 
                            src="/vera-logo.png" // Assurez-vous que l'image est dans /public
                            alt="Vera Logo" 
                            className="h-12 mx-auto mb-2" 
                        />
                        <h2 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary">
                            Rejoignez Vera
                        </h2>
                        <p className="text-vera-text-dark dark:text-gray-400 mt-2">
                            L'engagement vers des rencontres sérieuses commence ici.
                        </p>
                    </div>

                    <SignupForm onSubmit={handleSignup} />
                    
                    {/* Lien vers la connexion */}
                    <p className="text-center text-sm mt-6 text-vera-text-dark dark:text-gray-400">
                        Vous avez déjà un compte ?{' '}
                        <Link 
                            to="/login" 
                            className="text-vera-primary dark:text-vera-secondary font-semibold hover:underline"
                        >
                            Connectez-vous ici
                        </Link>
                    </p>
                </div>
            </div>

            {/* Colonne de Droite : Image/Marketing (Visible uniquement sur les grands écrans) */}
            <div className="hidden lg:flex lg:w-1/2 bg-vera-primary items-center justify-center p-12">
                <div className="text-white text-center">
                    <h3 className="font-poppins text-4xl font-bold mb-4">
                        Trouvez une Connexion Vraie
                    </h3>
                    <p className="text-xl max-w-lg mb-8">
                        Notre approche Slow Dating et notre Score de Fiabilité vous garantissent des échanges de qualité.
                    </p>
                    <Link 
                        to="/" 
                        className="inline-flex items-center px-6 py-3 bg-white text-vera-primary font-semibold rounded-full hover:bg-gray-200 transition duration-200"
                    >
                        En savoir plus sur Vera <FaArrowRight className="ml-2" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;