// src/components/profile/ProfileStep2_Photos.jsx
import React, { useState } from 'react';
import { FaCamera, FaTrashAlt, FaPlus, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const ProfileStep2Photos = ({ data, onNext, onPrev }) => {
    const [photos, setPhotos] = useState(data.photos || []);
    const MIN_PHOTOS = 3;

    // Simule le téléchargement d'une image
    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Dans une vraie app, ici vous feriez l'appel API (Laravel) pour uploader et obtenir l'URL
            const newPhotoUrl = URL.createObjectURL(file); // Simuler une URL
            if (photos.length < 6) {
                setPhotos([...photos, newPhotoUrl]);
            }
        }
    };

    const handlePhotoDelete = (index) => {
        setPhotos(photos.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (photos.length < MIN_PHOTOS) {
            alert(`Veuillez ajouter au moins ${MIN_PHOTOS} photos pour continuer.`);
            return;
        }
        onNext({ photos });
    };

    return (
        <div className="space-y-6">
            <h2 className="font-poppins text-2xl font-semibold text-vera-text-dark dark:text-gray-100 mb-6">
                2. Vos photos ({photos.length}/{MIN_PHOTOS} minimum)
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
                Ajoutez des photos claires et représentatives. Les photos de groupe ou floues peuvent réduire votre Score de Fiabilité.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[...Array(6)].map((_, index) => (
                    <div 
                        key={index} 
                        className={`relative w-full h-40 rounded-lg overflow-hidden border-2 ${
                            index < photos.length 
                                ? 'border-vera-primary dark:border-vera-secondary' 
                                : 'border-dashed border-gray-300 dark:border-gray-600'
                        } flex items-center justify-center bg-gray-100 dark:bg-gray-700`}
                    >
                        {photos[index] ? (
                            <>
                                <img src={photos[index]} alt={`Profil ${index}`} className="w-full h-full object-cover" />
                                <button 
                                    onClick={() => handlePhotoDelete(index)} 
                                    className="absolute top-1 right-1 bg-vera-error text-white p-1 rounded-full hover:bg-red-700 transition"
                                >
                                    <FaTrashAlt className="text-sm" />
                                </button>
                            </>
                        ) : (
                            index === photos.length && (
                                <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-vera-primary transition">
                                    <FaPlus className="text-xl mb-1" />
                                    <span className="text-xs">Ajouter</span>
                                    <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                                </label>
                            )
                        )}
                    </div>
                ))}
            </div>
            
            <div className="flex justify-between mt-8">
                <button type="button" onClick={onPrev} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center transition">
                    <FaArrowLeft className="mr-2" /> Précédent
                </button>
                <button type="submit" onClick={handleSubmit} disabled={photos.length < MIN_PHOTOS} className={`px-6 py-3 font-semibold rounded-lg shadow-md transition duration-200 flex items-center ${photos.length >= MIN_PHOTOS ? 'bg-vera-primary hover:bg-green-700 text-white dark:bg-vera-secondary dark:hover:bg-amber-600' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}>
                    Suivant <FaArrowRight className="ml-2" />
                </button>
            </div>
        </div>
    );
};

export default ProfileStep2Photos;