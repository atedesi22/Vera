// src/components/profile/ProfileStep4_CultureWall.jsx
import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaQuoteLeft, FaBook, FaFilm, FaMusic, FaMapMarkedAlt, FaHeart } from 'react-icons/fa';

const idealPlaces = [
    { value: 'Cafe', label: '☕ Café' },
    { value: 'Museum', label: '🏛️ Musée' },
    { value: 'Park', label: '🌳 Parc' },
    { value: 'Bar', label: '🥂 Bar' },
    { value: 'Concert', label: '🎶 Concert' },
    { value: 'Hike', label: '⛰️ Rando' },
];

const loveLanguages = [
    { value: 'Words', label: 'Mots d\'Affirmation' },
    { value: 'Acts', label: 'Actes de Service' },
    { value: 'Gifts', label: 'Recevoir des Cadeaux' },
    { value: 'Time', label: 'Temps de Qualité' },
    { value: 'Touch', label: 'Contact Physique' },
];

const ProfileStep4CultureWall = ({ data, onNext, onPrev }) => {
    const [formData, setFormData] = useState({
        debatePoint: data.cultureWall.debatePoint || '',
        lastDiscoveries: data.cultureWall.lastDiscoveries || [],
        idealPlace: data.cultureWall.idealPlace || '',
        loveLanguage: data.cultureWall.loveLanguage || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleDiscoveryChange = (index, field, value) => {
        const newDiscoveries = [...formData.lastDiscoveries];
        newDiscoveries[index] = { ...newDiscoveries[index], [field]: value };
        setFormData(prev => ({ ...prev, lastDiscoveries: newDiscoveries }));
    };

    // Assure qu'il y a 3 slots pour les découvertes
    if (formData.lastDiscoveries.length < 3) {
        setFormData(prev => ({ 
            ...prev, 
            lastDiscoveries: [...prev.lastDiscoveries, ...Array(3 - prev.lastDiscoveries.length).fill({ type: '', title: '' })]
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        // Vérification minimale pour s'assurer que les champs clés sont remplis
        if (!formData.debatePoint || !formData.idealPlace || !formData.loveLanguage) {
            alert("Veuillez remplir au moins les champs 'Débat', 'Lieu Idéal' et 'Langage de l'Amour'.");
            return;
        }
        onNext({ cultureWall: formData });
    };

    const inputClasses = "w-full p-3 border border-vera-border-light dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-secondary focus:border-transparent dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 transition duration-150";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6">
                4. Votre Mur de la Culture (Profondeur)
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
                C'est ce qui déclenchera les meilleures conversations !
            </p>

            {/* Mon Point de Débat */}
            <div className="space-y-2">
                <label className="flex items-center font-semibold text-vera-text-dark dark:text-gray-200">
                    <FaQuoteLeft className="mr-2 text-vera-primary" /> Mon Point de Débat (Max 250 caractères)
                </label>
                <textarea 
                    name="debatePoint" 
                    value={formData.debatePoint} 
                    onChange={handleChange} 
                    className={`${inputClasses} h-24`} 
                    maxLength="250"
                    placeholder="Ex: Le télétravail devrait être la norme..."
                    required
                ></textarea>
                <p className="text-right text-xs text-gray-500">{formData.debatePoint.length} / 250</p>
            </div>

            {/* Ma Dernière Découverte (3 slots) */}
            <div className="space-y-2">
                <label className="font-semibold text-vera-text-dark dark:text-gray-200">
                    Mes 3 Dernières Découvertes Culturelles
                </label>
                {formData.lastDiscoveries.slice(0, 3).map((discovery, index) => (
                    <div key={index} className="flex space-x-2">
                        <select 
                            value={discovery.type || ''} 
                            onChange={(e) => handleDiscoveryChange(index, 'type', e.target.value)} 
                            className={`${inputClasses} w-1/3 appearance-none`}
                        >
                            <option value="">Type</option>
                            <option value="Livre">Livre</option>
                            <option value="Film">Film/Série</option>
                            <option value="Musique">Musique/Podcast</option>
                        </select>
                        <input 
                            type="text" 
                            value={discovery.title || ''} 
                            onChange={(e) => handleDiscoveryChange(index, 'title', e.target.value)} 
                            placeholder="Titre de l'œuvre" 
                            className={`${inputClasses} w-2/3`}
                        />
                    </div>
                ))}
            </div>
            
            {/* Mon Lieu Idéal */}
            <div className="space-y-2">
                <label className="flex items-center font-semibold text-vera-text-dark dark:text-gray-200">
                    <FaMapMarkedAlt className="mr-2 text-vera-primary" /> Mon Lieu de Premier Rendez-vous Idéal
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {idealPlaces.map((place) => (
                        <div 
                            key={place.value}
                            className={`p-2 rounded-lg border cursor-pointer text-center text-sm transition ${
                                formData.idealPlace === place.value 
                                    ? 'bg-vera-secondary/20 border-vera-secondary font-semibold' 
                                    : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                            onClick={() => setFormData(prev => ({ ...prev, idealPlace: place.value }))}
                        >
                            {place.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mon Langage de l'Amour */}
            <div className="space-y-2">
                <label className="flex items-center font-semibold text-vera-text-dark dark:text-gray-200">
                    <FaHeart className="mr-2 text-vera-primary" /> Mon Langage de l'Amour (Crucial pour la communication)
                </label>
                <select name="loveLanguage" value={formData.loveLanguage} onChange={handleChange} className={`${inputClasses} appearance-none`} required>
                    <option value="">Sélectionnez un langage</option>
                    {loveLanguages.map(lang => <option key={lang.value} value={lang.value}>{lang.label}</option>)}
                </select>
            </div>


            <div className="flex justify-between pt-6">
                <button type="button" onClick={onPrev} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center transition">
                    <FaArrowLeft className="mr-2" /> Précédent
                </button>
                <button type="submit" className="px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600 flex items-center">
                    Suivant <FaArrowRight className="ml-2" />
                </button>
            </div>
        </form>
    );
};

export default ProfileStep4CultureWall;