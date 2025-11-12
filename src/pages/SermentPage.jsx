// src/pages/SermentPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignature, FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from 'react-icons/fa';

const SermentPage = () => {
    const [hasAgreed, setHasAgreed] = useState(false);
    const navigate = useNavigate();

    const sermentPoints = [
        { 
            id: 1, 
            text: "J'utiliserai Vera avec honnêteté, en créant un profil qui reflète fidèlement qui je suis.", 
            icon: <FaCheckCircle className="text-vera-success" /> 
        },
        { 
            id: 2, 
            text: "Je m'engage à répondre à mes matchs dans les délais impartis (48h) et à ne pas pratiquer le 'ghosting'.", 
            icon: <FaTimesCircle className="text-vera-error" /> 
        },
        { 
            id: 3, 
            text: "J'aurai des conversations respectueuses et constructives, privilégiant la profondeur à la superficialité.", 
            icon: <FaCheckCircle className="text-vera-success" /> 
        },
        { 
            id: 4, 
            text: "Je serai clair sur mon 'Badge d'Intention' et respecterai celles des autres utilisateurs.", 
            icon: <FaExclamationTriangle className="text-vera-alert" /> 
        }
    ];

    const handleAcceptSerment = () => {
        if (hasAgreed) {
            // Ici, vous feriez l'appel API pour marquer l'utilisateur comme ayant accepté le serment
            // Exemple: axios.post('/api/user/accept-serment');
            
            // Rediriger vers la prochaine étape : la construction du profil
            navigate('/onboarding/profile-creation'); 
        } else {
            alert("Vous devez accepter le serment pour continuer l'expérience Vera.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-vera-bg-light dark:bg-gray-900 transition-colors duration-300 p-4">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl text-center">
                
                <FaSignature className="text-vera-primary dark:text-vera-secondary text-5xl mx-auto mb-4" />
                
                <h1 className="font-poppins text-4xl font-bold text-vera-primary dark:text-vera-secondary mb-2">
                    Le Serment de Vera
                </h1>
                <p className="text-vera-text-dark dark:text-gray-400 mb-8 text-lg">
                    L'expérience Vera repose sur l'engagement et le respect mutuel.
                </p>

                {/* Section du Serment Détaillé */}
                <div className="text-left space-y-4 mb-10 p-6 border border-vera-border-light dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <h3 className="font-poppins text-xl font-semibold text-vera-text-dark dark:text-gray-100 mb-4 border-b pb-2 border-vera-border-light dark:border-gray-600">
                        Je m'engage à :
                    </h3>
                    {sermentPoints.map(point => (
                        <div key={point.id} className="flex items-start">
                            <div className="pt-1">{point.icon}</div>
                            <p className="ml-3 text-vera-text-dark dark:text-gray-300">
                                {point.text}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Acceptation */}
                <div className="flex items-center justify-center mb-8">
                    <input 
                        id="accept-serment" 
                        type="checkbox" 
                        checked={hasAgreed}
                        onChange={(e) => setHasAgreed(e.target.checked)}
                        className="h-5 w-5 text-vera-primary rounded border-gray-300 focus:ring-vera-secondary" 
                    />
                    <label 
                        htmlFor="accept-serment" 
                        className="ml-3 block text-base font-semibold text-vera-text-dark dark:text-gray-200 cursor-pointer"
                    >
                        J'ai lu et j'accepte les termes du Serment de Vera.
                    </label>
                </div>

                {/* Bouton de Validation */}
                <button
                    onClick={handleAcceptSerment}
                    disabled={!hasAgreed}
                    className={`w-full sm:w-80 px-6 py-3 font-semibold rounded-lg shadow-lg transition duration-300 ${
                        hasAgreed 
                            ? 'bg-vera-primary hover:bg-green-700 text-white dark:bg-vera-secondary dark:hover:bg-amber-600' 
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400'
                    }`}
                >
                    Je jure, Commencer la Création de Profil
                </button>
                
            </div>
        </div>
    );
};

export default SermentPage;