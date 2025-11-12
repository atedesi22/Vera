// src/pages/DatePlanningPage.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaPaperPlane, FaTimes } from 'react-icons/fa';

// Données simulées pour la démo
const mockMatchData = {
    name: 'Lucas',
    idealPlace: 'Café', // Tiré de son Mur de la Culture
};

const idealPlacesOptions = [
    { value: 'Cafe', label: '☕ Café Intello' },
    { value: 'Museum', label: '🏛️ Musée ou Galerie' },
    { value: 'Park', label: '🌳 Balade dans un Parc' },
    { value: 'Bar', label: '🥂 Bar Cosy' },
    { value: 'Other', label: 'Autre (à définir)' },
];

const DatePlanningPage = () => {
    const { matchId } = useParams();
    const navigate = useNavigate();
    
    // Simuler le chargement des données
    const match = mockMatchData; 

    const [formData, setFormData] = useState({
        date: '',
        time: '',
        locationType: match.idealPlace, // Pré-rempli avec le lieu idéal du match
        customLocation: '',
        message: `Hé ${match.name}, j'ai hâte de te rencontrer ! J'ai pensé que ce créneau pourrait nous convenir.`,
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSuggestDate = (e) => {
        e.preventDefault();
        
        if (!formData.date || !formData.time || !formData.locationType) {
            setError("Veuillez sélectionner une date, une heure et un type de lieu.");
            return;
        }

        if (formData.locationType === 'Other' && formData.customLocation.trim() === '') {
            setError("Veuillez spécifier le lieu si vous avez choisi 'Autre'.");
            return;
        }
        
        // Simuler l'envoi de la proposition au backend (Laravel)
        const proposal = {
            matchId,
            date: formData.date,
            time: formData.time,
            location: formData.locationType === 'Other' ? formData.customLocation : formData.locationType,
            message: formData.message,
        };

        console.log("Proposition de date envoyée:", proposal);
        
        // Rediriger vers la page de confirmation/statut
        navigate(`/date-status/${matchId}`, { state: { proposalSent: true, matchName: match.name } });
    };

    const inputClasses = "w-full p-3 border border-vera-border-light dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-secondary focus:border-transparent dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 transition duration-150";

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 p-4 pt-8">
            <div className="w-full max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl">
                
                <button onClick={() => navigate(-1)} className="text-2xl text-vera-text-dark dark:text-gray-300 hover:opacity-80 transition mb-6">
                    <FaArrowLeft />
                </button>

                <h1 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary mb-2">
                    Date avec {match.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Définissez la première étape de votre rencontre.
                </p>

                {error && <div className="bg-vera-error/10 text-vera-error p-3 rounded-md font-semibold text-center mb-4">{error}</div>}

                <form onSubmit={handleSuggestDate} className="space-y-6">
                    
                    {/* 1. Sélection du Créneau (Date & Heure) */}
                    <h2 className="font-semibold text-xl flex items-center text-vera-text-dark dark:text-gray-100">
                        <FaCalendarAlt className="mr-2 text-vera-primary" /> Quand ?
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <input 
                                type="date" 
                                name="date" 
                                value={formData.date} 
                                onChange={handleChange} 
                                className={inputClasses} 
                                min={new Date().toISOString().split('T')[0]} // Empêche les dates passées
                                required 
                            />
                        </div>
                        <div className="relative">
                            <input 
                                type="time" 
                                name="time" 
                                value={formData.time} 
                                onChange={handleChange} 
                                className={inputClasses} 
                                required 
                            />
                        </div>
                    </div>

                    {/* 2. Sélection du Lieu */}
                    <h2 className="font-semibold text-xl flex items-center pt-4 text-vera-text-dark dark:text-gray-100">
                        <FaMapMarkerAlt className="mr-2 text-vera-primary" /> Où ?
                    </h2>
                    
                    <div className="p-3 bg-vera-secondary/10 dark:bg-gray-700 rounded-lg text-sm text-vera-secondary dark:text-amber-500 font-medium">
                        Suggestion basée sur le profil de {match.name} : **{match.idealPlace}**
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {idealPlacesOptions.map((place) => (
                            <div 
                                key={place.value} 
                                className={`p-3 rounded-lg border-2 cursor-pointer text-center transition ${
                                    formData.locationType === place.value 
                                        ? 'border-vera-primary bg-vera-primary/10 font-semibold' 
                                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                                onClick={() => setFormData(prev => ({ ...prev, locationType: place.value, customLocation: '' }))}
                            >
                                {place.label}
                            </div>
                        ))}
                    </div>

                    {/* Champ personnalisé si "Autre" est sélectionné */}
                    {formData.locationType === 'Other' && (
                        <input 
                            type="text" 
                            name="customLocation" 
                            placeholder="Nom du lieu (Ex: Le Bistro de Montmartre)" 
                            value={formData.customLocation} 
                            onChange={handleChange} 
                            className={inputClasses} 
                            required
                        />
                    )}
                    
                    {/* 3. Message d'accompagnement */}
                    <h2 className="font-semibold text-xl flex items-center pt-4 text-vera-text-dark dark:text-gray-100">
                        <FaPaperPlane className="mr-2 text-vera-primary" /> Message à {match.name}
                    </h2>
                    <textarea 
                        name="message" 
                        value={formData.message} 
                        onChange={handleChange} 
                        className={`${inputClasses} h-24`} 
                        placeholder="Ajoutez une touche personnelle..."
                    ></textarea>

                    {/* Bouton de soumission */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center px-4 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600"
                        >
                            Envoyer la Proposition de Date <FaPaperPlane className="ml-2" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DatePlanningPage;