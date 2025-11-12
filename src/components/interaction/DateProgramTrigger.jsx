// src/components/interaction/DateProgramTrigger.jsx
import React from 'react';
import { FaCalendarAlt, FaStar, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DateProgramTrigger = ({ matchId, matchName, conversationLevel }) => {
    
    // Règle d'Affichage : Seulement si la conversation est assez avancée
    // conversationLevel est une valeur hypothétique basée sur le nombre de messages échangés
    const isReadyForDate = conversationLevel > 5; 

    if (!isReadyForDate) {
        return (
            <div className="p-3 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
                Continuez la discussion avec {matchName} pour débloquer le Programme de Date.
            </div>
        );
    }

    return (
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 border-t border-vera-primary dark:border-vera-secondary shadow-lg">
            <h3 className="font-poppins text-lg font-bold text-vera-primary dark:text-vera-secondary mb-2 flex items-center">
                <FaCalendarAlt className="mr-2" /> Programme de Date Vera
            </h3>
            <p className="text-sm text-vera-text-dark dark:text-gray-300 mb-3">
                Vous avez bien progressé ! Prêt(e) à passer au niveau supérieur ?
            </p>

            {/* Bouton pour lancer la planification */}
            <Link
                to={`/date-program/${matchId}`}
                className="w-full flex items-center justify-center px-4 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600"
            >
                Planifier une Date avec {matchName} <FaArrowRight className="ml-2" />
            </Link>
            
            <div className="flex items-center justify-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                <FaStar className="text-vera-primary mr-1" /> Cette fonctionnalité est basée sur la confiance mutuelle.
            </div>
        </div>
    );
};

export default DateProgramTrigger;