// src/pages/ChatPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPaperPlane, FaClock, FaTimesCircle, FaCheckCircle } from 'react-icons/fa';
import DateProgramTrigger from '../components/interaction/DateProgramTrigger'; // <-- Importez

const mockChatHistory = [
    { sender: 'other', message: 'Ton point de débat sur l\'art est passionnant ! Je suis en désaccord, on en parle ?', time: '10:00' },
    { sender: 'you', message: 'Absolument ! J\'adore argumenter. J\'ai hâte d\'entendre ton point de vue.', time: '10:05' },
];

const ChatPage = () => {
    const { matchId } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState(mockChatHistory);
    const [input, setInput] = useState('');
    const [timeLeft, setTimeLeft] = useState(48 * 3600); // 48 heures en secondes
    const matchName = "Lucas"; // Simulé

    // Simuler le niveau de conversation basé sur le nombre de messages (pour la démo)
    const conversationLevel = messages.length;

    // Logique du compte à rebours
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (input.trim() === '') return;

        const newMessage = { sender: 'you', message: input.trim(), time: new Date().toLocaleTimeString().substring(0, 5) };
        setMessages([...messages, newMessage]);
        setInput('');
        // Envoi au backend...
    };

    const isExpired = timeLeft === 0;

    return (
        <div className="min-h-screen flex flex-col bg-vera-bg-light dark:bg-gray-900">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 p-4 flex items-center shadow-md border-b border-vera-border-light dark:border-gray-700">
                <button onClick={() => navigate('/matches')} className="text-2xl text-vera-primary dark:text-vera-secondary hover:opacity-80 transition">
                    <FaArrowLeft />
                </button>
                <h1 className="font-poppins text-xl font-bold ml-4 flex-grow">{matchName}</h1>
            </div>

            {/* Compte à Rebours 48h */}
            <div className={`p-2 text-center text-sm font-semibold transition-all duration-500 ${isExpired ? 'bg-vera-error text-white' : 'bg-vera-secondary/20 text-vera-secondary dark:text-amber-500'}`}>
                {isExpired ? (
                    <span className='flex items-center justify-center'><FaTimesCircle className='mr-1' /> Match Expiré.</span>
                ) : (
                    <span className='flex items-center justify-center'>
                        <FaClock className='mr-1' /> Temps restant pour le premier contact : {formatTime(timeLeft)}
                    </span>
                )}
            </div>

            {/* Zone de Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div 
                        key={index} 
                        className={`flex ${msg.sender === 'you' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-xs md:max-w-md p-3 rounded-xl shadow-md ${
                            msg.sender === 'you' 
                                ? 'bg-vera-primary text-white rounded-br-none' 
                                : 'bg-gray-200 dark:bg-gray-700 text-vera-text-dark dark:text-gray-100 rounded-tl-none'
                        }`}>
                            <p>{msg.message}</p>
                            <span className={`text-xs mt-1 block ${msg.sender === 'you' ? 'text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>{msg.time}</span>
                        </div>
                    </div>
                ))}
                {/* Espace pour le scroll en bas */}
                <div className="h-10"></div> 
            </div>

            {/* Déclencheur du Programme de Date (positionné au-dessus de la zone de saisie) */}
            {!isExpired && (
                <DateProgramTrigger 
                    matchId={matchId} 
                    matchName={matchName} 
                    conversationLevel={conversationLevel} // Passage du niveau simulé
                />
            )}

            {/* Zone de Saisie */}
            <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 border-t border-vera-border-light dark:border-gray-700">
                <form onSubmit={handleSend} className="flex space-x-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => isExpired ? null : setInput(e.target.value)}
                        placeholder={isExpired ? "Ce match a expiré." : "Écrivez votre message..."}
                        className="flex-grow p-3 border border-gray-300 dark:border-gray-700 rounded-full focus:ring-2 focus:ring-vera-primary dark:bg-gray-700 dark:text-gray-100"
                        disabled={isExpired}
                    />
                    <button
                        type="submit"
                        disabled={isExpired || input.trim() === ''}
                        className={`p-3 rounded-full text-white transition duration-200 ${
                            isExpired || input.trim() === ''
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-vera-primary hover:bg-green-700 dark:bg-vera-secondary dark:hover:bg-amber-600'
                        }`}
                    >
                        <FaPaperPlane />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatPage;