// src/pages/EmailVerificationPage.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaEnvelopeOpenText, FaSpinner } from 'react-icons/fa';

const EmailVerificationPage = () => {
    const location = useLocation();
    const email = new URLSearchParams(location.search).get('email'); // Récupère l'email de l'URL si fourni
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleResendEmail = async () => {
        setIsLoading(true);
        setMessage('');
        setError('');
        try {
            // Simule un appel API pour renvoyer l'email
            // Dans une vraie application, vous feriez un appel à votre backend Laravel
            // Exemple: await axios.post('/api/email/resend-verification', { email });
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simuler un délai API
            setMessage("Un nouvel email de vérification a été envoyé !");
            setIsLoading(false);
        } catch (err) {
            setError("Erreur lors du renvoi de l'email. Veuillez réessayer.");
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-vera-bg-light dark:bg-gray-900 transition-colors duration-300 p-4">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl text-center">
                
                <img 
                    src="/vera-logo.png" 
                    alt="Vera Logo" 
                    className="h-12 mx-auto mb-6" 
                />
                
                <FaEnvelopeOpenText className="text-vera-primary dark:text-vera-secondary text-6xl mx-auto mb-6" />
                
                <h2 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary mb-4">
                    Vérifiez votre Email
                </h2>
                <p className="text-vera-text-dark dark:text-gray-400 mb-6">
                    Nous avons envoyé un lien de vérification à l'adresse email : <br/>
                    <strong className="text-vera-primary dark:text-vera-secondary">{email || "votre adresse email"}</strong>
                </p>
                <p className="text-vera-text-dark dark:text-gray-400 mb-6">
                    Veuillez cliquer sur ce lien pour activer votre compte et commencer votre expérience Vera.
                </p>

                {message && (
                    <div className="bg-vera-success/10 text-vera-success p-3 rounded-md mb-4 font-semibold">
                        {message}
                    </div>
                )}
                {error && (
                    <div className="bg-vera-error/10 text-vera-error p-3 rounded-md mb-4 font-semibold">
                        {error}
                    </div>
                )}

                <button 
                    onClick={handleResendEmail} 
                    disabled={isLoading}
                    className="w-full sm:w-auto px-6 py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600 flex items-center justify-center mx-auto"
                >
                    {isLoading ? (
                        <FaSpinner className="animate-spin mr-2" />
                    ) : (
                        <FaEnvelopeOpenText className="mr-2" />
                    )}
                    Renvoyer l'email
                </button>

                <p className="text-center text-sm mt-8 text-vera-text-dark dark:text-gray-500">
                    Vous avez vérifié votre email ? <br/>
                    <Link 
                        to="/login" 
                        className="text-vera-primary dark:text-vera-secondary font-semibold hover:underline"
                    >
                        Connectez-vous maintenant
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default EmailVerificationPage;