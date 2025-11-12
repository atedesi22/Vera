// src/pages/VeraGoldPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaArrowLeft, FaGem, FaFilter, FaEye, FaBolt, FaStar, FaLock, FaCheck } from 'react-icons/fa';

const goldFeatures = [
    { 
        icon: <FaEye className="text-vera-secondary" />, 
        title: "Voir Qui Vous Aime (Vera Sight)", 
        description: "Découvrez instantanément quels profils vous ont liké, pour un matching garanti. (Hors profils quotidiens)." 
    },
    { 
        icon: <FaFilter className="text-vera-secondary" />, 
        title: "Filtres Avancés (Mur de la Culture)", 
        description: "Filtrez vos 3 profils quotidiens selon des critères approfondis (Point de Débat, Langage de l'Amour, etc.)." 
    },
    { 
        icon: <FaBolt className="text-vera-secondary" />, 
        title: "Flash Match Illimité", 
        description: "Accédez à plus d'un Flash Match par jour et prolongez leur durée de 2 heures." 
    },
    { 
        icon: <FaCalendarAlt className="text-vera-secondary" />, 
        title: "Contourner les 48h (Optionnel)", 
        description: "Ayez la possibilité d'envoyer le premier message 24h/24, sans le risque d'expiration de match." 
    },
    { 
        icon: <FaStar className="text-vera-secondary" />, 
        title: "Score de Fiabilité Boosté", 
        description: "Votre score est mis en avant auprès des profils les plus fiables (85%+)." 
    },
];

const plans = [
    { duration: "1 Mois", price: "19.99€", special: false },
    { duration: "3 Mois", price: "49.99€", special: true, save: "Économisez 17%" },
    { duration: "6 Mois", price: "79.99€", special: false, save: "Économisez 33%" },
];


const VeraGoldPage = () => {
    const navigate = useNavigate();
    const isGoldUser = false; // Simuler l'état de l'utilisateur

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300">
            {/* Header */}
            <div className="p-4 flex items-center shadow-sm bg-white dark:bg-gray-800 border-b border-vera-border-light dark:border-gray-700">
                <button onClick={() => navigate(-1)} className="text-2xl text-vera-text-dark dark:text-gray-300 hover:opacity-80 transition">
                    <FaArrowLeft />
                </button>
                <h1 className="font-poppins text-xl font-bold ml-4">Abonnement</h1>
            </div>
            
            <div className="w-full max-w-xl mx-auto p-4 md:p-8">

                {/* Bannière Vera Gold */}
                <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 p-6 rounded-xl shadow-xl text-white text-center mb-8 relative overflow-hidden">
                    <FaGem className="text-5xl mx-auto mb-2 opacity-80" />
                    <h2 className="font-poppins text-4xl font-extrabold mb-1">
                        Vera <span className="text-gray-900">Gold</span>
                    </h2>
                    <p className="text-lg font-semibold italic">L'intention. L'Exclusivité. Le Cœur.</p>
                    <div className="absolute -right-4 -bottom-4 text-[100px] opacity-10 rotate-12">
                        <FaLock />
                    </div>
                </div>

                {isGoldUser && (
                     <div className="bg-vera-success/20 text-vera-success p-3 rounded-lg text-center font-semibold mb-6 flex items-center justify-center">
                        <FaCheck className="mr-2"/> Vous êtes un fier membre Vera Gold !
                    </div>
                )}

                {/* Avantages Clés */}
                <div className="space-y-4 mb-8">
                    <h3 className="font-poppins text-xl font-bold border-l-4 border-vera-secondary pl-3 mb-4">
                        Les Bénéfices Gold
                    </h3>
                    {goldFeatures.map((feature, index) => (
                        <div key={index} className="flex items-start p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                            <div className="text-2xl mr-4 mt-1">{feature.icon}</div>
                            <div>
                                <h4 className="font-semibold text-vera-text-dark dark:text-gray-100">{feature.title}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Plans d'Abonnement */}
                {!isGoldUser && (
                    <div className="space-y-4">
                        <h3 className="font-poppins text-xl font-bold border-l-4 border-vera-secondary pl-3 mb-4">
                            Choisissez votre Plan
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {plans.map((plan, index) => (
                                <div 
                                    key={index}
                                    className={`p-5 rounded-xl border-2 text-center transition duration-200 cursor-pointer ${
                                        plan.special 
                                            ? 'border-vera-secondary bg-vera-secondary/10 shadow-lg scale-105' 
                                            : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-vera-primary'
                                    }`}
                                >
                                    {plan.special && (
                                        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                            POPULAIRE
                                        </div>
                                    )}
                                    <p className="font-semibold text-lg">{plan.duration}</p>
                                    <p className="font-poppins text-3xl font-extrabold my-2 text-vera-primary dark:text-vera-secondary">
                                        {plan.price}
                                    </p>
                                    {plan.save && (
                                        <p className="text-xs text-vera-success font-semibold mt-1">{plan.save}</p>
                                    )}
                                    <button
                                        onClick={() => alert(`Processus de paiement pour ${plan.duration}`)}
                                        className="mt-4 w-full py-2 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg text-sm transition dark:bg-vera-secondary dark:hover:bg-amber-600"
                                    >
                                        Obtenir Gold
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* Mentions Légales */}
                 <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-8 pt-4 border-t border-vera-border-light dark:border-gray-700">
                    L'abonnement Vera Gold est renouvelable automatiquement. Lisez les conditions générales d'abonnement pour plus de détails.
                </p>

            </div>
        </div>
    );
};

export default VeraGoldPage;