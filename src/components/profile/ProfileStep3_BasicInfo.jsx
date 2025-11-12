// src/components/profile/ProfileStep3_Intent.jsx
import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaRing, FaCoffee, FaGlassCheers, FaQuestionCircle } from 'react-icons/fa';

const intents = [
    { value: 'Serious', label: '💍 Relation Sérieuse', icon: <FaRing /> },
    { value: 'NewPeople', label: '☕ Rencontres/Nouveaux Amis', icon: <FaCoffee /> },
    { value: 'Casual', label: '🥂 Rencontre sans Engagement', icon: <FaGlassCheers /> },
    { value: 'Open', label: '❓ Ouvert à tout', icon: <FaQuestionCircle /> },
];

const ProfileStep3Intent = ({ data, onNext, onPrev }) => {
    const [intent, setIntent] = useState(data.intent || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!intent) {
            alert("Veuillez sélectionner votre intention.");
            return;
        }
        onNext({ intent });
    };

    const intentCardClass = (value) => 
        `p-4 rounded-xl border-2 cursor-pointer transition duration-200 flex flex-col items-center text-center ${
            intent === value 
                ? 'border-vera-secondary bg-vera-secondary/10 shadow-lg' 
                : 'border-gray-300 dark:border-gray-600 hover:border-vera-primary dark:hover:border-vera-secondary'
        }`;

    return (
        <div className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6">
                3. Votre Badge d'Intention (Obligatoire)
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
                Soyez clair. Cela est crucial pour le matching et la transparence sur Vera.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {intents.map((item) => (
                    <div 
                        key={item.value}
                        className={intentCardClass(item.value)}
                        onClick={() => setIntent(item.value)}
                    >
                        <div className={`text-4xl mb-2 ${intent === item.value ? 'text-vera-secondary' : 'text-vera-primary dark:text-gray-300'}`}>
                            {item.icon}
                        </div>
                        <span className="font-semibold text-sm">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="flex justify-between mt-8">
                <button type="button" onClick={onPrev} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center transition">
                    <FaArrowLeft className="mr-2" /> Précédent
                </button>
                <button type="submit" onClick={handleSubmit} disabled={!intent} className={`px-6 py-3 font-semibold rounded-lg shadow-md transition duration-200 flex items-center ${intent ? 'bg-vera-primary hover:bg-green-700 text-white dark:bg-vera-secondary dark:hover:bg-amber-600' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}>
                    Suivant <FaArrowRight className="ml-2" />
                </button>
            </div>
        </div>
    );
};

export default ProfileStep3Intent;