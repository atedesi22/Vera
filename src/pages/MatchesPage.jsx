// src/pages/MatchesPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCommentDots, FaClock, FaHeart, FaUserCircle, FaExclamationTriangle } from 'react-icons/fa';

const mockMatches = [
    { id: 'm1', name: 'Lucas', lastMessage: 'Super idée de date ! Hâte de te retrouver.', timestamp: '2h', timer: 12, photo: 'https://images.unsplash.com/photo-1544168190-79c17527004f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', status: 'active' },
    { id: 'm2', name: 'Chloé', lastMessage: 'C\'était un bon point de débat !', timestamp: '12h', timer: 36, photo: 'https://images.unsplash.com/photo-1506794778202-dfa79234ecb4?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', status: 'pending' },
    { id: 'm3', name: 'Julien', lastMessage: 'Salut ! J\'ai aimé ta découverte.', timestamp: '3 jours', timer: 0, photo: 'https://images.unsplash.com/photo-1594913222858-a53e0f46d510?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', status: 'expired' },
];

const MatchesPage = () => {
    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 p-4 pt-8">
            <h1 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary mb-6 text-center">
                Vos Matchs ({mockMatches.filter(m => m.status !== 'expired').length})
            </h1>

            <div className="w-full max-w-xl mx-auto space-y-4">
                {mockMatches.map(match => (
                    <Link 
                        key={match.id} 
                        to={match.status === 'expired' ? '#' : `/chat/${match.id}`} 
                        className={`block p-4 rounded-xl shadow-lg transition duration-200 flex items-center ${
                            match.status === 'expired' 
                                ? 'bg-gray-200 dark:bg-gray-700 opacity-60 cursor-not-allowed' 
                                : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                    >
                        <img 
                            src={match.photo} 
                            alt={match.name} 
                            className="w-14 h-14 object-cover rounded-full mr-4 border-2 border-vera-primary dark:border-vera-secondary"
                        />
                        <div className="flex-grow">
                            <h3 className="font-semibold text-lg text-vera-text-dark dark:text-gray-100 flex items-center">
                                {match.name}
                                {match.status === 'expired' && <FaExclamationTriangle className="ml-2 text-vera-error text-sm" title="Match Expiré" />}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{match.lastMessage || "Nouveau match !"}</p>
                        </div>
                        
                        {match.status !== 'expired' && (
                            <div className="text-right ml-4 flex flex-col items-end">
                                <div className="flex items-center text-sm font-semibold text-vera-primary dark:text-vera-secondary">
                                    <FaClock className="mr-1" /> 
                                    {match.timer > 0 ? `${match.timer}h` : 'Maintenant !'}
                                </div>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{match.timestamp}</span>
                            </div>
                        )}
                        {match.status === 'expired' && (
                             <span className="text-sm font-semibold text-vera-error ml-4">Expiré</span>
                        )}
                    </Link>
                ))}
            </div>

            <div className="text-center mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg max-w-xl mx-auto">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                    **Règle des 48h :** Vous et votre match avez 48 heures pour envoyer le premier message. Si le temps s'écoule, le match disparaît.
                </p>
            </div>
        </div>
    );
};

export default MatchesPage;