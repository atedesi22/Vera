// src/components/interaction/CrossMatchModal.jsx
import React from 'react';
import { FaMapMarkedAlt, FaCompass, FaTimes, FaHeart } from 'react-icons/fa';

// Simulation de l'image de la carte (doit être dans /public ou un chemin accessible)
const MAP_IMAGE = 'https://via.placeholder.com/350x200?text=Carte+de+Proximit%C3%A9+Simul%C3%A9e'; 

const mockCrossProfile = {
    name: 'Thomas',
    age: 32,
    location: 'Croisé près du Louvre',
    lastSeen: 'Il y a 10 minutes'
};

const CrossMatchModal = ({ isVisible, onClose, onLike }) => {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-2xl w-full max-w-sm text-center transform scale-100 transition-transform duration-300">
                
                <FaMapMarkedAlt className="text-vera-primary text-5xl mx-auto mb-3" />
                <h3 className="font-poppins text-2xl font-bold text-vera-primary mb-2">
                    Alerte Croisée !
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Vous avez croisé un utilisateur Vera près de votre position !
                </p>

                {/* Simulation de la Carte */}
                <div className="mb-4 border-2 border-vera-primary rounded-lg overflow-hidden">
                    {/*  */}
                    <img 
                        src={MAP_IMAGE} 
                        alt="Alerte Croisée Carte" 
                        className="w-full h-40 object-cover"
                    />
                </div>

                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg mb-4">
                    <p className="font-bold text-lg">{mockCrossProfile.name}, {mockCrossProfile.age}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{mockCrossProfile.location}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{mockCrossProfile.lastSeen}</p>
                </div>

                <div className="flex justify-center space-x-4 mt-6">
                    <button 
                        onClick={onClose} 
                        className="p-3 rounded-full bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xl hover:bg-gray-400 transition"
                    >
                        <FaTimes />
                    </button>
                    <button 
                        onClick={() => { onLike(mockCrossProfile); onClose(); }} 
                        className="flex items-center px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition duration-200"
                    >
                        Liker avec Commentaire <FaHeart className="ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CrossMatchModal;