// src/components/discovery/DiscoveryCard.jsx
import React from 'react';
import { Link } from "react-router-dom";
import { FaHeart, FaCommentDots, FaBook, FaFilm, FaMusic, FaMapMarkedAlt, FaQuestionCircle, FaStar, FaUserCircle } from 'react-icons/fa';

const DiscoveryCard = ({ profile, onLikeWithComment, getIconForIntent }) => {
    const { name, age, mainPhoto, badgeIntent, reliabilityScore, cultureWall, interests } = profile;

    const IconWrapper = ({ children, onClick, tooltip }) => (
        <div className="relative group cursor-pointer" onClick={onClick}>
            {children}
            {tooltip && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-max p-2 bg-gray-700 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    {tooltip}
                </div>
            )}
        </div>
    );

    return (
        <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-vera-border-light dark:border-gray-700">
            {/* Image de Profil */}
            <img 
                src={mainPhoto} 
                alt={name} 
                className="w-full h-80 object-cover" 
            />

            {/* Infos Principales & Badges */}
            <div className="p-4 pt-2">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="font-poppins text-3xl font-bold text-vera-text-dark dark:text-gray-100">
                        {name}, {age}
                    </h2>
                    <div className="flex items-center space-x-2">
                        {/* Badge d'Intention */}
                        <IconWrapper tooltip={`Intention: ${badgeIntent}`}>
                            <div className="text-xl text-vera-primary dark:text-vera-secondary">
                                {getIconForIntent(badgeIntent)}
                            </div>
                        </IconWrapper>
                        {/* Score de Fiabilité */}
                        <IconWrapper tooltip={`Score de Fiabilité: ${reliabilityScore}%`}>
                            <div className="flex items-center text-vera-primary dark:text-vera-secondary">
                                <FaStar className="text-lg mr-1" />
                                <span className="font-semibold text-lg">{reliabilityScore}%</span>
                            </div>
                        </IconWrapper>
                    </div>
                </div>

                {/* Mur de la Culture - Points cliquables pour commenter */}
                <div className="space-y-4 mb-6">
                    {/* Point de Débat */}
                    <div className="p-3 bg-vera-bg-light dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition" onClick={() => onLikeWithComment("Point de Débat")}>
                        <p className="font-semibold text-sm text-vera-text-dark dark:text-gray-200 flex items-center">
                            <FaQuestionCircle className="mr-2 text-vera-primary dark:text-vera-secondary" /> Mon Point de Débat
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 line-clamp-2">
                            "{cultureWall.debatePoint}"
                        </p>
                    </div>

                    {/* Dernières Découvertes */}
                    <div className="p-3 bg-vera-bg-light dark:bg-gray-700 rounded-lg">
                        <p className="font-semibold text-sm text-vera-text-dark dark:text-gray-200 flex items-center mb-2">
                            <FaBook className="mr-2 text-vera-primary dark:text-vera-secondary" /> Mes Dernières Découvertes
                        </p>
                        {cultureWall.lastDiscoveries.map((discovery, index) => discovery.title && (
                            <p 
                                key={index} 
                                className="text-gray-600 dark:text-gray-300 text-sm mb-1 ml-4 cursor-pointer hover:underline"
                                onClick={() => onLikeWithComment(`Découverte: ${discovery.title}`)}
                            >
                                - {discovery.type}: {discovery.title}
                            </p>
                        ))}
                    </div>

                    {/* Lieu Idéal */}
                    <div className="p-3 bg-vera-bg-light dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition" onClick={() => onLikeWithComment("Lieu Idéal")}>
                        <p className="font-semibold text-sm text-vera-text-dark dark:text-gray-200 flex items-center">
                            <FaMapMarkedAlt className="mr-2 text-vera-primary dark:text-vera-secondary" /> Mon Lieu Idéal
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                            {cultureWall.idealPlace}
                        </p>
                    </div>

                    {/* Langage de l'Amour */}
                     <div className="p-3 bg-vera-bg-light dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition" onClick={() => onLikeWithComment("Langage de l'Amour")}>
                        <p className="font-semibold text-sm text-vera-text-dark dark:text-gray-200 flex items-center">
                            <FaHeart className="mr-2 text-vera-primary dark:text-vera-secondary" /> Mon Langage de l'Amour
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                            {cultureWall.loveLanguage}
                        </p>
                    </div>
                </div>

                {/* Intérêts Généraux */}
                <div className="mb-4">
                    <p className="font-semibold text-sm text-vera-text-dark dark:text-gray-200 mb-2">Intérêts :</p>
                    <div className="flex flex-wrap gap-2">
                        {interests.map((interest, index) => (
                            <span 
                                key={index} 
                                className="px-3 py-1 bg-vera-primary/10 dark:bg-gray-700 text-vera-primary dark:text-vera-secondary rounded-full text-xs font-medium cursor-pointer hover:bg-vera-primary/20 transition"
                                onClick={() => onLikeWithComment(`Intérêt: ${interest}`)}
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </div>
                
                {/* Bouton pour voir le profil complet (pourrait être un modal ou une page) */}
                <Link to={`/profile/${profile.id}`} className="block text-center text-vera-primary dark:text-vera-secondary hover:underline mt-4 text-sm">
                    Voir le profil complet
                </Link>
            </div>
        </div>
    );
};

export default DiscoveryCard;