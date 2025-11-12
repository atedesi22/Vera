// src/pages/ProfileDetailPage.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaHeart, FaCommentDots, FaStar, FaMapMarkerAlt, FaQuestionCircle, FaBook, FaFilm, FaMusic, FaRing, FaCoffee, FaGlassCheers } from 'react-icons/fa';

// Réutilise les données simulées (ajoute quelques photos supplémentaires)
const mockProfile = {
    id: '1',
    name: 'Anna',
    age: 28,
    photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1509305717105-ed1da81861ad?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ],
    badgeIntent: 'Serious',
    reliabilityScore: 85,
    location: 'Paris 18e',
    bio: "Artiste dans l'âme, je cherche quelqu'un qui apprécie les longues balades dans les musées et les discussions passionnées sur le sens de la vie. Le temps de qualité est ma langue de l'amour.",
    cultureWall: {
        debatePoint: "L'art est-il subjectif ou existe-t-il une beauté universelle ? Je penche pour le subjectif, argumentons !",
        lastDiscoveries: [
            {type: 'Livre', title: 'Sapiens: Une brève histoire de l\'humanité'}, 
            {type: 'Film', title: 'Parasite (Bong Joon-ho)'}, 
            {type: 'Musique', title: 'Un album de jazz très underground...'},
        ],
        idealPlace: 'Museum',
        loveLanguage: 'Words'
    },
    interests: ['Lecture', 'Voyages', 'Philosophie', 'Expositions', 'Randonnée']
};

// Fonction utilitaire (réutilisée)
const getIconForIntent = (intentValue) => {
    switch(intentValue) {
        case 'Serious': return <FaRing className="text-vera-secondary" />;
        case 'NewPeople': return <FaCoffee className="text-gray-500" />;
        case 'Casual': return <FaGlassCheers className="text-gray-500" />;
        default: return <FaQuestionCircle className="text-gray-500" />;
    }
};

const ProfileDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // En réalité, on ferait un fetch API avec l'ID
    const profile = mockProfile; 

    if (!profile) {
        return <div className="p-10 text-center">Profil non trouvé.</div>;
    }

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300">
            {/* Header / Bouton Retour */}
            <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-vera-border-light dark:border-gray-700 p-4 flex items-center shadow-sm">
                <button onClick={() => navigate(-1)} className="text-2xl text-vera-primary dark:text-vera-secondary hover:opacity-80 transition">
                    <FaArrowLeft />
                </button>
                <h1 className="font-poppins text-xl font-bold ml-4">{profile.name}'s Profil</h1>
            </div>

            <div className="w-full max-w-xl mx-auto pb-20">
                {/* Galerie de Photos */}
                <div className="grid grid-cols-2 gap-1 mb-6">
                    {profile.photos.map((photo, index) => (
                        <img 
                            key={index}
                            src={photo} 
                            alt={`${profile.name} photo ${index + 1}`} 
                            className={`w-full object-cover ${index === 0 ? 'h-96 col-span-2' : 'h-48'}`}
                        />
                    ))}
                </div>

                {/* Section Infos */}
                <div className="px-4 space-y-6">
                    {/* Nom, Age, Score, Intention */}
                    <div className="pb-4 border-b border-vera-border-light dark:border-gray-700">
                        <h2 className="font-poppins text-4xl font-bold">{profile.name}, {profile.age}</h2>
                        <div className="flex items-center space-x-4 mt-2 text-lg">
                            <span className="flex items-center text-vera-primary dark:text-vera-secondary">
                                <FaStar className="mr-1" /> {profile.reliabilityScore}% (Fiabilité)
                            </span>
                            <span className="flex items-center text-gray-500 dark:text-gray-400">
                                {getIconForIntent(profile.badgeIntent)}
                                <span className="ml-1 text-sm font-medium">{profile.badgeIntent}</span>
                            </span>
                        </div>
                        <p className="flex items-center text-gray-500 dark:text-gray-400 mt-1">
                            <FaMapMarkerAlt className="mr-2" /> {profile.location}
                        </p>
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <h3 className="font-semibold text-xl border-l-4 border-vera-primary pl-2">À propos</h3>
                        <p className="text-gray-600 dark:text-gray-300">{profile.bio}</p>
                    </div>

                    {/* Mur de la Culture Détaillé */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-xl border-l-4 border-vera-primary pl-2">Mur de la Culture</h3>
                        
                        <div className="bg-vera-bg-light dark:bg-gray-800 p-4 rounded-lg shadow-inner">
                            <p className="font-semibold flex items-center mb-1 text-vera-primary dark:text-vera-secondary"><FaQuestionCircle className="mr-2"/> Point de Débat</p>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">"{profile.cultureWall.debatePoint}"</p>
                        </div>
                        
                        <div className="bg-vera-bg-light dark:bg-gray-800 p-4 rounded-lg shadow-inner">
                            <p className="font-semibold flex items-center mb-1 text-vera-primary dark:text-vera-secondary"><FaBook className="mr-2"/> Découvertes</p>
                            {profile.cultureWall.lastDiscoveries.map((d, i) => (
                                <p key={i} className="text-gray-600 dark:text-gray-300 text-sm ml-4">- {d.type}: {d.title}</p>
                            ))}
                        </div>
                        
                        <div className="bg-vera-bg-light dark:bg-gray-800 p-4 rounded-lg shadow-inner">
                            <p className="font-semibold flex items-center mb-1 text-vera-primary dark:text-vera-secondary"><FaHeart className="mr-2"/> Langage de l'Amour</p>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">{profile.cultureWall.loveLanguage}</p>
                        </div>
                    </div>
                    
                    {/* Intérêts */}
                    <div className="space-y-2">
                        <h3 className="font-semibold text-xl border-l-4 border-vera-primary pl-2">Intérêts</h3>
                        <div className="flex flex-wrap gap-2">
                            {profile.interests.map((i, idx) => (
                                <span key={idx} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-vera-text-dark dark:text-gray-300 rounded-full text-sm font-medium">
                                    {i}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Footer d'Action (fixe en bas pour l'interaction) */}
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-gray-800 shadow-2xl border-t border-vera-border-light dark:border-gray-700 flex justify-center space-x-4">
                        <button onClick={() => navigate(-1)} className="p-4 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-2xl hover:bg-gray-300 dark:hover:bg-gray-600 transition duration-200 shadow-md">
                            <FaTimes />
                        </button>
                        {/* Ce bouton devrait ouvrir le modal de commentaire comme sur la page de découverte */}
                        <button onClick={() => alert("Ouvrir le modal de commentaire pour liker !")} className="p-4 rounded-full bg-vera-primary dark:bg-vera-secondary text-white text-2xl hover:bg-green-700 dark:hover:bg-amber-600 transition duration-200 shadow-lg">
                            <FaCommentDots />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileDetailPage;