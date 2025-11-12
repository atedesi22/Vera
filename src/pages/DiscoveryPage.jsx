// src/pages/DiscoveryPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCoffee, FaGlassCheers, FaQuestionCircle, FaHeart, FaCommentDots, FaTimes, FaUserCircle, FaStar, FaRing } from 'react-icons/fa';
import DiscoveryCard from '../components/discovery/DiscoveryCard'; // Composant pour chaque profil
import { IoMdInformationCircleOutline } from 'react-icons/io'; // Icône pour le tooltip d'information
import FlashMatchModal from '../components/interaction/FlashMatchModal';
import CrossMatchModal from '../components/interaction/CrossMatchModal';


// Données de profils simulées pour la démonstration
const mockProfiles = [
    {
        id: '1',
        name: 'Anna',
        age: 28,
        mainPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        badgeIntent: 'Serious',
        reliabilityScore: 85,
        cultureWall: {
            debatePoint: "L'art est-il subjectif ou existe-t-il une beauté universelle ?",
            lastDiscoveries: [{type: 'Livre', title: 'Sapiens'}, {type: 'Film', title: 'Parasite'}],
            idealPlace: 'Museum',
            loveLanguage: 'Words'
        },
        interests: ['Lecture', 'Voyages', 'Philosophie']
    },
    {
        id: '2',
        name: 'Marc',
        age: 30,
        mainPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        badgeIntent: 'NewPeople',
        reliabilityScore: 92,
        cultureWall: {
            debatePoint: "Le café est-il meilleur glacé ou chaud, quelle que soit la saison ?",
            lastDiscoveries: [{type: 'Musique', title: 'Album de Vianney'}],
            idealPlace: 'Cafe',
            loveLanguage: 'Acts'
        },
        interests: ['Cuisine', 'Sport', 'Musique Live']
    },
    {
        id: '3',
        name: 'Sophie',
        age: 26,
        mainPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        badgeIntent: 'Open',
        reliabilityScore: 78,
        cultureWall: {
            debatePoint: "Les réseaux sociaux nous rapprochent-ils ou nous éloignent-ils ?",
            lastDiscoveries: [{type: 'Livre', title: '1984'}],
            idealPlace: 'Park',
            loveLanguage: 'Time'
        },
        interests: ['Photographie', 'Méditation']
    }
];

const DiscoveryPage = () => {
    const [showFlashModal, setShowFlashModal] = useState(false);
    const [showCrossModal, setShowCrossModal] = useState('');
    const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
    const [showCommentModal, setShowCommentModal] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [selectedInterest, setSelectedInterest] = useState(''); // Pour cibler un intérêt à commenter

    const currentProfile = mockProfiles[currentProfileIndex];

    useEffect(() => {
        // Logique pour charger les profils quotidiens depuis le backend
        // Cela peut être déclenché une fois par jour
    }, []);

    const handleSkip = () => {
        if (currentProfileIndex < mockProfiles.length - 1) {
            setCurrentProfileIndex(currentProfileIndex + 1);
        } else {
            alert("Vous avez vu tous vos profils d'aujourd'hui ! Revenez demain.");
            // Ou rediriger vers une page "Pas de nouveaux profils"
        }
    };

    const handleInitiateLikeWithComment = (interest = '') => {
        setSelectedInterest(interest);
        setShowCommentModal(true);
    };

    const handleSendComment = () => {
        if (commentText.trim().length < 10) {
            alert("Votre commentaire doit faire au moins 10 caractères.");
            return;
        }
        console.log(`Liking ${currentProfile.name} with comment on ${selectedInterest}: "${commentText}"`);
        // Ici, enverriez l'action "like avec commentaire" au backend
        
        setShowCommentModal(false);
        setCommentText('');
        setSelectedInterest('');
        handleSkip(); // Passe au profil suivant après l'action
    };

    const getIconForIntent = (intentValue) => {
        switch(intentValue) {
            case 'Serious': return <FaRing className="text-vera-secondary" />;
            case 'NewPeople': return <FaCoffee className="text-gray-500" />;
            case 'Casual': return <FaGlassCheers className="text-gray-500" />;
            case 'Open': return <FaQuestionCircle className="text-gray-500" />;
            default: return <FaUserCircle className="text-gray-500" />;
        }
    };

    return (
        
        <div className="min-h-screen flex flex-col items-center bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300 p-4 pb-20 md:pb-4">
            <div className="w-full max-w-md md:max-w-lg bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl shadow-2xl mt-4 mb-4">
                <div className="text-center mb-6 flex items-center justify-center">
                    <h1 className="font-poppins text-2xl font-bold text-vera-primary dark:text-vera-secondary mr-2">
                        Vos Matchs du Jour
                    </h1>
                    <div className="relative group">
                        <IoMdInformationCircleOutline className="text-gray-400 text-xl cursor-help" />
                        <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-64 p-3 bg-gray-700 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                            Découvrez 3 profils chaque jour. Pour "liker", laissez un commentaire sur un point du profil.
                        </div>
                    </div>
                </div>

                {currentProfile ? (
                    <DiscoveryCard 
                        profile={currentProfile} 
                        onLikeWithComment={handleInitiateLikeWithComment}
                        getIconForIntent={getIconForIntent} // Passe la fonction pour l'icône
                    />
                ) : (
                    <div className="text-center py-10">
                        <p className="text-xl text-vera-text-dark dark:text-gray-300">
                            Vous avez vu tous vos profils d'aujourd'hui !
                        </p>
                        <p className="mt-4 text-gray-500">Revenez demain pour de nouvelles découvertes.</p>
                    </div>
                )}

                {currentProfile && (
                    <div className="flex justify-around mt-8">
                        <button 
                            onClick={handleSkip} 
                            className="p-4 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-2xl hover:bg-gray-300 dark:hover:bg-gray-600 transition duration-200 shadow-md"
                        >
                            <FaTimes />
                        </button>
                        <button 
                            onClick={() => handleInitiateLikeWithComment()} // Option de commenter n'importe où
                            className="p-4 rounded-full bg-vera-primary dark:bg-vera-secondary text-white text-2xl hover:bg-green-700 dark:hover:bg-amber-600 transition duration-200 shadow-lg"
                        >
                            <FaCommentDots />
                        </button>
                        {/* Le bouton Like simple sans commentaire n'est pas permis par votre règle, donc on ne l'ajoute pas ici */}
                    </div>
                )}
            </div>

            {/* Modal de Commentaire */}
            {showCommentModal && currentProfile && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-sm text-center">
                        <h3 className="font-poppins text-xl font-bold text-vera-primary dark:text-vera-secondary mb-4">
                            Laissez un commentaire à {currentProfile.name}
                        </h3>
                        {selectedInterest && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                Votre commentaire sera lié à : <span className="font-semibold text-vera-primary">{selectedInterest}</span>
                            </p>
                        )}
                        <textarea
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Exprimez ce qui vous a intéressé dans son profil (min. 10 caractères)..."
                            rows="4"
                            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-primary dark:bg-gray-700 dark:text-gray-100 mb-4"
                        ></textarea>
                        <div className="flex justify-end space-x-3">
                            <button 
                                onClick={() => setShowCommentModal(false)} 
                                className="px-5 py-2 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                            >
                                Annuler
                            </button>
                            <button 
                                onClick={handleSendComment} 
                                className={`px-5 py-2 rounded-lg font-semibold transition ${commentText.trim().length >= 10 ? 'bg-vera-primary hover:bg-green-700 text-white dark:bg-vera-secondary dark:hover:bg-amber-600' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}
                            >
                                Envoyer & Liker
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Affichage des modals pour la démo */}
<FlashMatchModal 
    isVisible={showFlashModal} 
    onClose={() => setShowFlashModal(false)} 
    onLike={(profile) => { console.log(`Flash Match liked: ${profile.name}`); }} 
/>

<CrossMatchModal 
    isVisible={showCrossModal} 
    onClose={() => setShowCrossModal(false)} 
    onLike={(profile) => { console.log(`Cross Match liked: ${profile.name}`); }} 
/>

{/* Pour tester: Ajoutez des boutons pour ouvrir les modals dans la DiscoveryPage */}
<div className="flex justify-center space-x-4 mt-4 w-full max-w-md">
    <button onClick={() => setShowFlashModal(true)} className="px-4 py-2 bg-vera-secondary text-white rounded-lg">Test Flash</button>
    <button onClick={() => setShowCrossModal(true)} className="px-4 py-2 bg-vera-primary text-white rounded-lg">Test Croisé</button>
</div>
        </div>
    );
};

export default DiscoveryPage;