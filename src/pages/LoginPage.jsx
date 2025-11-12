// src/pages/LoginPage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import LoginForm from '../components/auth/LoginForm'; // Nous allons créer ce composant

const LoginPage = ({ setIsLoggedIn }) => { // Réception de setIsLoggedIn pour changer l'état global
    const navigate = useNavigate();

    const handleLogin = (formData) => {
        console.log("Données de connexion :", formData);
        // Ici, vous feriez l'appel API à votre backend Laravel pour l'authentification
        // En cas de succès :
        setIsLoggedIn(true); // Mettre à jour l'état de connexion global
        navigate('/dashboard'); // Rediriger l'utilisateur vers son tableau de bord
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
                            Connectez-vous à Vera
                        </h2>
                        <p className="text-vera-text-dark dark:text-gray-400 mt-2">
                            Retrouvez vos matchs et poursuivez vos conversations.
                        </p>
                    </div>

                    <LoginForm onSubmit={handleLogin} />
                    
                    {/* Lien vers l'inscription */}
                    <p className="text-center text-sm mt-6 text-vera-text-dark dark:text-gray-400">
                        Pas encore membre ?{' '}
                        <Link 
                            to="/signup" 
                            className="text-vera-primary dark:text-vera-secondary font-semibold hover:underline"
                        >
                            Inscrivez-vous ici
                        </Link>
                    </p>
                </div>
            </div>

            {/* Colonne de Droite : Image/Marketing (Visible uniquement sur les grands écrans) */}
            <div className="hidden lg:flex lg:w-1/2 bg-vera-primary items-center justify-center p-12">
                <div className="text-white text-center">
                    <h3 className="font-poppins text-4xl font-bold mb-4">
                        La confiance est au cœur de chaque relation
                    </h3>
                    <p className="text-xl max-w-lg mb-8">
                        Grâce au Score de Fiabilité de Vera, vous savez avec qui vous interagissez.
                    </p>
                    <Link 
                        to="/" 
                        className="inline-flex items-center px-6 py-3 bg-white text-vera-primary font-semibold rounded-full hover:bg-gray-200 transition duration-200"
                    >
                        Pourquoi Vera ? <FaArrowRight className="ml-2" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;