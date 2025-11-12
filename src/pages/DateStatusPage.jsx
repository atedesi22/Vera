// src/pages/DateStatusPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaHourglassHalf, FaTimesCircle, FaCalendarCheck, FaCalendarPlus, FaRegTimesCircle } from 'react-icons/fa';

// Données simulées pour la démo
const mockDateProposals = {
    // Proposition envoyée par l'utilisateur actuel
    'match123': {
        status: 'pending', // 'pending', 'accepted', 'declined', 'expired'
        proposer: 'you', // 'you' ou 'other'
        matchName: 'Lucas',
        date: '2024-03-15',
        time: '19:30',
        location: 'Café de la Paix',
        message: "Hé Lucas, j'ai hâte de te rencontrer ! J'ai pensé que ce créneau pourrait nous convenir.",
        // Ajoutez un champ pour l'ID du message de chat lié pour naviguer si besoin
    },
    // Proposition reçue par l'utilisateur actuel
    'match456': {
        status: 'pending',
        proposer: 'other',
        matchName: 'Sophie',
        date: '2024-03-20',
        time: '18:00',
        location: 'Musée du Louvre',
        message: "Salut ! J'ai adoré ton idée de date au musée. Ça te dirait cette proposition ?",
    },
    // Date acceptée
    'match789': {
        status: 'accepted',
        proposer: 'you',
        matchName: 'Anna',
        date: '2024-03-10',
        time: '20:00',
        location: 'Le Chardon Bleu (Bar)',
        message: "Super, hâte de te voir !",
    },
    // Date refusée
    'match000': {
        status: 'declined',
        proposer: 'other',
        matchName: 'Marc',
        date: '2024-03-12',
        time: '19:00',
        location: 'Parc des Buttes-Chaumont',
        message: "Désolé, je ne suis pas disponible ce jour-là.",
    }
};

const DateStatusPage = () => {
    const { matchId } = useParams();
    const navigate = useNavigate();
    const location = useLocation(); // Pour récupérer les données passées depuis navigate

    const [currentProposal, setCurrentProposal] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Simuler le chargement d'une proposition existante ou l'état après envoi
    useEffect(() => {
        // En réalité: faire un appel API pour récupérer la proposition de date pour ce matchId
        const dataFromPreviousPage = location.state;

        if (dataFromPreviousPage && dataFromPreviousPage.proposalSent) {
            // C'est une confirmation après avoir envoyé une nouvelle proposition
            // On peut simuler l'affichage de cette proposition
            setCurrentProposal(mockDateProposals[matchId] || { 
                status: 'pending', 
                proposer: 'you', 
                matchName: dataFromPreviousPage.matchName, 
                date: '2024-03-XX', // Placeholders
                time: 'XX:XX', 
                location: 'Lieu Suggeré', 
                message: 'Votre proposition a été envoyée !' 
            });
        } else {
            // On arrive sur cette page pour voir le statut d'une proposition existante
            setCurrentProposal(mockDateProposals[matchId]);
        }
        setIsLoading(false);
    }, [matchId, location.state]);

    const handleAccept = () => {
        // En réalité: appel API pour accepter la proposition
        console.log(`Proposition de date avec ${currentProposal.matchName} acceptée !`);
        setCurrentProposal(prev => ({ ...prev, status: 'accepted' }));
        // Rediriger vers le chat avec un message de confirmation
        navigate(`/chat/${matchId}`, { state: { dateAccepted: true } });
    };

    const handleDecline = () => {
        // En réalité: appel API pour refuser la proposition
        console.log(`Proposition de date avec ${currentProposal.matchName} refusée.`);
        setCurrentProposal(prev => ({ ...prev, status: 'declined' }));
        // Rediriger vers le chat avec un message de refus
        navigate(`/chat/${matchId}`, { state: { dateDeclined: true } });
    };

    const handleRepropose = () => {
        // Rediriger vers la page de planification pour faire une nouvelle proposition
        navigate(`/date-program/${matchId}`);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-vera-bg-light dark:bg-gray-900">
                <p className="text-vera-text-dark dark:text-gray-300">Chargement de la proposition...</p>
            </div>
        );
    }

    if (!currentProposal) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-vera-bg-light dark:bg-gray-900 p-4 text-center">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl">
                    <p className="text-vera-text-dark dark:text-gray-300 mb-4">
                        Aucune proposition de date trouvée pour ce match.
                    </p>
                    <button onClick={() => navigate(-1)} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-vera-text-dark dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                        Retour au Chat
                    </button>
                </div>
            </div>
        );
    }

    const { status, proposer, matchName, date, time, location: dateLocation, message } = currentProposal;

    // Définir les classes et icônes en fonction du statut
    let statusIcon, statusText, statusColorClass;
    switch (status) {
        case 'pending':
            statusIcon = <FaHourglassHalf />;
            statusText = proposer === 'you' ? 'En Attente de Réponse' : 'Proposition Reçue';
            statusColorClass = 'bg-vera-secondary/20 text-vera-secondary dark:text-amber-500';
            break;
        case 'accepted':
            statusIcon = <FaCheckCircle />;
            statusText = 'Date Confirmée !';
            statusColorClass = 'bg-vera-success/20 text-vera-success';
            break;
        case 'declined':
            statusIcon = <FaTimesCircle />;
            statusText = 'Proposition Refusée';
            statusColorClass = 'bg-vera-error/20 text-vera-error';
            break;
        case 'expired':
            statusIcon = <FaRegTimesCircle />;
            statusText = 'Proposition Expirée';
            statusColorClass = 'bg-gray-400/20 text-gray-500';
            break;
        default:
            statusIcon = <FaQuestionCircle />;
            statusText = 'Statut Inconnu';
            statusColorClass = 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300';
    }

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 p-4 pt-8">
            <div className="w-full max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl">
                
                <button onClick={() => navigate('/matches')} className="text-2xl text-vera-text-dark dark:text-gray-300 hover:opacity-80 transition mb-6">
                    <FaArrowLeft />
                </button>

                <h1 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary mb-2">
                    Date avec {matchName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Gérez votre proposition de rencontre.
                </p>

                {/* Statut de la Proposition */}
                <div className={`p-4 rounded-xl text-center font-semibold text-lg flex items-center justify-center space-x-2 mb-8 ${statusColorClass}`}>
                    {statusIcon} <span>{statusText}</span>
                </div>

                {/* Détails de la Proposition */}
                <div className="space-y-4 mb-8 p-4 border border-vera-border-light dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <p className="font-semibold text-vera-text-dark dark:text-gray-200">
                        Proposé par : <span className="text-vera-primary dark:text-vera-secondary">{proposer === 'you' ? 'Vous' : matchName}</span>
                    </p>
                    <p className="text-vera-text-dark dark:text-gray-200 flex items-center"><FaCalendarCheck className="mr-2 text-vera-primary" /> **Date :** {date} à {time}</p>
                    <p className="text-vera-text-dark dark:text-gray-200 flex items-center"><FaMapMarkerAlt className="mr-2 text-vera-primary" /> **Lieu :** {dateLocation}</p>
                    <p className="text-vera-text-dark dark:text-gray-200 mt-4">**Message :** <span className="italic">"{message}"</span></p>
                </div>

                {/* Actions en fonction du statut et du proposant */}
                {status === 'pending' && proposer === 'other' && (
                    <div className="flex justify-around space-x-4">
                        <button onClick={handleDecline} className="flex-1 px-4 py-3 border border-vera-error text-vera-error font-semibold rounded-lg hover:bg-vera-error/10 transition">
                            <FaRegTimesCircle className="inline mr-2" /> Refuser
                        </button>
                        <button onClick={handleAccept} className="flex-1 px-4 py-3 bg-vera-success hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition">
                            <FaCalendarCheck className="inline mr-2" /> Accepter
                        </button>
                    </div>
                )}

                {status === 'pending' && proposer === 'you' && (
                    <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-700 dark:text-gray-300">Votre proposition est en attente de réponse de la part de {matchName}.</p>
                        <button onClick={() => navigate(`/chat/${matchId}`)} className="mt-4 text-vera-primary hover:underline dark:text-vera-secondary">
                            Retour au Chat
                        </button>
                    </div>
                )}

                {(status === 'declined' || status === 'expired') && (
                    <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-700 dark:text-gray-300 mb-4">Cette proposition n'a pas abouti.</p>
                        <button onClick={handleRepropose} className="px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition dark:bg-vera-secondary dark:hover:bg-amber-600">
                            <FaCalendarPlus className="inline mr-2" /> Faire une Nouvelle Proposition
                        </button>
                        <button onClick={() => navigate(`/chat/${matchId}`)} className="block mt-4 text-vera-text-dark hover:underline dark:text-gray-300">
                            Retour au Chat
                        </button>
                    </div>
                )}

                {status === 'accepted' && (
                    <div className="text-center p-4 bg-vera-success/10 rounded-lg">
                        <p className="text-vera-success font-bold text-lg mb-4">🎉 Votre date est confirmée ! 🎉</p>
                        <p className="text-gray-700 dark:text-gray-300">N'oubliez pas les détails. Bonne rencontre avec {matchName} !</p>
                        <button onClick={() => navigate(`/chat/${matchId}`)} className="mt-4 text-vera-primary hover:underline dark:text-vera-secondary">
                            Retour au Chat
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateStatusPage;