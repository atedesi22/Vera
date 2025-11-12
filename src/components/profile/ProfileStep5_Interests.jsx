// src/components/profile/ProfileStep5_Interests.jsx
import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaTags } from 'react-icons/fa';

const availableInterests = [
    "Voyages", "Cuisine", "Randonnée", "Jeux Vidéo", "Photographie", "Sport", 
    "Lecture", "Musique Live", "Théâtre", "Philosophie", "Sciences", "Méditation",
    "Jardinage", "Bénévolat"
];

const ProfileStep5Interests = ({ data, onNext, onPrev }) => {
    const [selectedInterests, setSelectedInterests] = useState(data.interests || []);
    const MAX_INTERESTS = 5;

    const handleToggleInterest = (interest) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(i => i !== interest));
        } else if (selectedInterests.length < MAX_INTERESTS) {
            setSelectedInterests([...selectedInterests, interest]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext({ interests: selectedInterests });
    };

    return (
        <div className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6">
                5. Intérêts Généraux ({selectedInterests.length}/{MAX_INTERESTS} max)
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
                Sélectionnez jusqu'à 5 thèmes pour affiner les suggestions de match.
            </p>

            <div className="flex flex-wrap gap-2 justify-center sm:justify-start p-4 border border-gray-300 dark:border-gray-700 rounded-lg">
                {availableInterests.map((interest) => (
                    <div 
                        key={interest}
                        className={`px-4 py-2 rounded-full border cursor-pointer transition duration-200 text-sm font-medium ${
                            selectedInterests.includes(interest) 
                                ? 'bg-vera-primary text-white border-vera-primary dark:bg-vera-secondary dark:border-vera-secondary' 
                                : 'bg-transparent text-vera-text-dark dark:text-gray-300 border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        } ${selectedInterests.length >= MAX_INTERESTS && !selectedInterests.includes(interest) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => handleToggleInterest(interest)}
                    >
                        <FaTags className="inline mr-1" /> {interest}
                    </div>
                ))}
            </div>

            <div className="flex justify-between pt-6">
                <button type="button" onClick={onPrev} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center transition">
                    <FaArrowLeft className="mr-2" /> Précédent
                </button>
                <button type="submit" onClick={handleSubmit} className="px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600 flex items-center">
                    Suivant <FaArrowRight className="ml-2" />
                </button>
            </div>
        </div>
    );
};

export default ProfileStep5Interests;