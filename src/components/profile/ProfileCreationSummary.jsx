// src/components/profile/ProfileCreationSummary.jsx
import React from 'react';
import { FaArrowLeft, FaCheckCircle, FaEdit, FaRing, FaCoffee,FaGlassCheers, FaQuestionCircle } from 'react-icons/fa';

const ProfileCreationSummary = ({ data, onNext, onPrev }) => {
    
    const { firstName, age, photos, intent, cultureWall, interests } = data;

    const intentDisplay = intents.find(i => i.value === intent)?.label || "Non spécifié";
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Le onNext de cette étape déclenchera l'envoi final des données dans ProfileCreationPage
        onNext({}); 
    };

    return (
        <div className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6 flex items-center justify-between">
                6. Résumé et Validation Finale
                <FaCheckCircle className="text-vera-primary" />
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
                Veuillez vérifier vos informations avant de rendre votre profil visible.
            </p>

            {/* Carte de Profil Simplifiée */}
            <div className="border border-vera-primary dark:border-vera-secondary p-4 rounded-lg shadow-inner bg-vera-primary/5 dark:bg-gray-700">
                <h3 className="font-poppins text-xl font-bold mb-3 text-vera-primary dark:text-vera-secondary">{firstName}, {age} ans</h3>
                
                {/* Badge d'Intention */}
                <p className="text-sm mb-4">
                    **Intention :** <span className="font-semibold">{intentDisplay}</span>
                </p>

                {/* Photos */}
                <div className="mb-4">
                    <p className="font-semibold text-sm mb-2">Photos ({photos.length})</p>
                    <div className="flex space-x-2 overflow-x-auto pb-2">
                        {photos.slice(0, 3).map((url, index) => (
                            <img key={index} src={url} alt={`Aperçu ${index}`} className="w-16 h-16 object-cover rounded-md shadow-md" />
                        ))}
                        {photos.length > 3 && <div className="w-16 h-16 flex items-center justify-center text-sm bg-gray-200 rounded-md">+{photos.length - 3}</div>}
                    </div>
                </div>

                {/* Mur de la Culture Aperçu */}
                <div className="space-y-2 text-sm">
                    <p>
                        **Point de Débat :** "{cultureWall.debatePoint.substring(0, 50)}..."
                    </p>
                    <p>
                        **Lieu Idéal :** {idealPlaces.find(p => p.value === cultureWall.idealPlace)?.label || 'Non spécifié'}
                    </p>
                    <p>
                        **Intérêts :** {interests.slice(0, 3).join(', ')}{interests.length > 3 ? '...' : ''}
                    </p>
                </div>
            </div>

            <div className="flex justify-between pt-6">
                <button type="button" onClick={onPrev} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center transition">
                    <FaArrowLeft className="mr-2" /> Modifier
                </button>
                <button type="submit" onClick={handleSubmit} className="px-6 py-3 bg-vera-success hover:bg-green-800 text-white font-semibold rounded-lg shadow-md transition duration-200 flex items-center dark:bg-vera-secondary dark:hover:bg-amber-600">
                    Valider le Profil et Démarrer <FaCheckCircle className="ml-2" />
                </button>
            </div>
        </div>
    );
};

export default ProfileCreationSummary;

// Réutilise les listes pour l'affichage
const idealPlaces = [
    { value: 'Cafe', label: '☕ Café' },
    { value: 'Museum', label: '🏛️ Musée' },
    { value: 'Park', label: '🌳 Parc' },
    { value: 'Bar', label: '🥂 Bar' },
    { value: 'Concert', label: '🎶 Concert' },
    { value: 'Hike', label: '⛰️ Rando' },
];

const intents = [
    { value: 'Serious', label: '💍 Relation Sérieuse', icon: <FaRing /> },
    { value: 'NewPeople', label: '☕ Rencontres/Nouveaux Amis', icon: <FaCoffee /> },
    { value: 'Casual', label: '🥂 Rencontre sans Engagement', icon: <FaGlassCheers /> },
    { value: 'Open', label: '❓ Ouvert à tout', icon: <FaQuestionCircle /> },
];