// src/components/interaction/FlashMatchModal.jsx
import React from 'react';
import { FaBolt, FaClock, FaHeart, FaTimes } from 'react-icons/fa';

const mockFlashProfile = {
    name: 'Alice',
    age: 27,
    photo: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    reason: "A le même 'Point de Débat' que vous !"
};

const FlashMatchModal = ({ isVisible, onClose, onLike }) => {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-2xl w-full max-w-sm text-center transform scale-100 transition-transform duration-300">
                
                <FaBolt className="text-vera-secondary text-5xl mx-auto mb-3 animate-pulse" />
                <h3 className="font-poppins text-2xl font-bold text-vera-secondary mb-2">
                    Flash Match !
                </h3>
                
                <div className="flex items-center justify-center mb-4 p-2 bg-vera-secondary/10 rounded-full text-vera-secondary">
                    <FaClock className="mr-2" />
                    <span className="font-semibold">Disponible ⏳ pendant 1 heure seulement !</span>
                </div>

                <div className="mb-4">
                    <img 
                        src={mockFlashProfile.photo} 
                        alt={mockFlashProfile.name} 
                        className="w-32 h-32 object-cover rounded-full mx-auto border-4 border-vera-secondary shadow-lg"
                    />
                    <p className="font-bold text-xl mt-3">{mockFlashProfile.name}, {mockFlashProfile.age}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        **Pourquoi un Flash Match ?** {mockFlashProfile.reason}
                    </p>
                </div>

                <div className="flex justify-center space-x-4 mt-6">
                    <button 
                        onClick={onClose} 
                        className="p-3 rounded-full bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xl hover:bg-gray-400 transition"
                    >
                        <FaTimes />
                    </button>
                    <button 
                        onClick={() => { onLike(mockFlashProfile); onClose(); }} 
                        className="flex items-center px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600"
                    >
                        Liker avec Commentaire <FaHeart className="ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FlashMatchModal;