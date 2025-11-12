// src/components/profile/ProfileStep1_BasicInfo.jsx
import React, { useState } from 'react';
import { FaUser, FaCalendarAlt, FaVenusMars, FaMapMarkerAlt } from 'react-icons/fa';

const ProfileStep1BasicInfo = ({ data, onNext }) => {
    const [formData, setFormData] = useState({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        age: data.age || '',
        gender: data.gender || '',
        locationAddress: data.location.address || '',
        // location_lat, location_lng seront gérés par une API de géocodage dans une vraie app
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.firstName || !formData.lastName || !formData.age || !formData.gender || !formData.locationAddress) {
            setError("Veuillez remplir tous les champs.");
            return;
        }
        if (formData.age < 18 || formData.age > 99) {
            setError("L'âge doit être entre 18 et 99 ans.");
            return;
        }
        // Simuler la récupération des coordonnées GPS à partir de l'adresse
        // Dans une vraie app, une API de géocodage serait utilisée ici
        const locationData = {
            address: formData.locationAddress,
            lat: 48.8566 + (Math.random() * 0.1 - 0.05), // Exemple
            lng: 2.3522 + (Math.random() * 0.1 - 0.05), // Exemple
        };
        onNext({ ...formData, location: locationData });
    };

    const inputClasses = "w-full p-3 pl-10 border border-vera-border-light dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-secondary focus:border-transparent dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 transition duration-150";
    const iconClasses = "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6">
                1. Vos informations de base
            </h2>

            {error && <div className="bg-vera-error/10 text-vera-error p-3 rounded-md font-semibold text-center">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <FaUser className={iconClasses} />
                    <input type="text" name="firstName" placeholder="Prénom" value={formData.firstName} onChange={handleChange} className={inputClasses} required />
                </div>
                <div className="relative">
                    <FaUser className={iconClasses} />
                    <input type="text" name="lastName" placeholder="Nom" value={formData.lastName} onChange={handleChange} className={inputClasses} required />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <FaCalendarAlt className={iconClasses} />
                    <input type="number" name="age" placeholder="Âge" value={formData.age} onChange={handleChange} className={inputClasses} min="18" max="99" required />
                </div>
                <div className="relative">
                    <FaVenusMars className={iconClasses} />
                    <select name="gender" value={formData.gender} onChange={handleChange} className={`${inputClasses} appearance-none`} required>
                        <option value="">Sélectionnez votre genre</option>
                        <option value="male">Homme</option>
                        <option value="female">Femme</option>
                        {/* Option pour d'autres genres si Vera les supporte, mais votre demande initiale excluait LGBTQ+ */}
                    </select>
                    {/* Flèche de sélection personnalisée si le navigateur n'affiche pas bien 'appearance-none' */}
                </div>
            </div>

            <div className="relative">
                <FaMapMarkerAlt className={iconClasses} />
                <input type="text" name="locationAddress" placeholder="Votre ville ou quartier" value={formData.locationAddress} onChange={handleChange} className={inputClasses} required />
            </div>

            <div className="flex justify-end mt-8">
                <button type="submit" className="px-8 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600">
                    Suivant
                </button>
            </div>
        </form>
    );
};

export default ProfileStep1BasicInfo;