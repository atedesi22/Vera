// src/pages/TermsOfServicePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaFileAlt } from 'react-icons/fa';

const TermsOfServicePage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300">
            {/* Header */}
            <div className="p-4 flex items-center shadow-sm bg-white dark:bg-gray-800 border-b border-vera-border-light dark:border-gray-700">
                <button onClick={() => navigate(-1)} className="text-2xl text-vera-text-dark dark:text-gray-300 hover:opacity-80 transition">
                    <FaArrowLeft />
                </button>
                <h1 className="font-poppins text-xl font-bold ml-4">Conditions Générales d'Utilisation</h1>
            </div>
            
            <div className="w-full max-w-xl mx-auto p-4 md:p-8 prose dark:prose-invert"> {/* 'prose' pour un style typographique standard */}
                <h2 className="font-poppins text-2xl font-bold text-vera-primary dark:text-vera-secondary mb-4 flex items-center">
                    <FaFileAlt className="mr-2" /> CGU de Vera Dating App
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    Dernière mise à jour : 1er Mars 2024
                </p>

                <h3>1. Introduction</h3>
                <p>
                    Bienvenue sur Vera, l'application de rencontre axée sur l'intention et le "slow dating". 
                    Les présentes Conditions Générales d'Utilisation (ci-après les "CGU") régissent votre 
                    accès et votre utilisation de l'application mobile Vera (ci-après l'"Application"), 
                    ainsi que tous les services et contenus associés fournis par [Nom de votre entreprise/Vera].
                    En accédant ou en utilisant l'Application, vous acceptez d'être lié par les présentes CGU.
                    Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser l'Application.
                </p>

                <h3>2. Acceptation des CGU</h3>
                <p>
                    En créant un compte Vera ou en utilisant l'Application de quelque manière que ce soit, 
                    vous reconnaissez avoir lu, compris et accepté d'être lié par les présentes CGU, 
                    ainsi que par notre Politique de Confidentialité.
                </p>

                <h3>3. Éligibilité</h3>
                <p>
                    Vous devez avoir au moins 18 ans pour créer un compte sur Vera et utiliser l'Application. 
                    En créant un compte, vous déclarez et garantissez que vous avez l'âge légal pour 
                    conclure un contrat contraignant et que vous n'êtes pas interdit d'utiliser les services 
                    en vertu des lois applicables.
                </p>

                <h3>4. Votre Compte Vera</h3>
                <ul>
                    <li>Vous êtes responsable de maintenir la confidentialité de vos informations de connexion.</li>
                    <li>Vous êtes seul responsable de toutes les activités qui se produisent sous votre compte.</li>
                    <li>Vous acceptez de nous informer immédiatement de toute utilisation non autorisée de votre compte.</li>
                </ul>

                <h3>5. Contenu et Comportement</h3>
                <p>
                    Vera promeut un environnement respectueux et authentique. Vous acceptez de ne pas :
                </p>
                <ul>
                    <li>Publier du contenu offensant, haineux, menaçant, obscène, pornographique ou sexuellement explicite.</li>
                    <li>Usurper l'identité d'une autre personne ou entité.</li>
                    <li>Harceler, intimider ou agresser d'autres utilisateurs.</li>
                    <li>Utiliser l'Application à des fins illégales ou non autorisées.</li>
                    <li>Partager des informations personnelles de tiers sans leur consentement.</li>
                </ul>

                <h3>6. Abonnements et Achats (Vera Gold)</h3>
                <p>
                    Vera propose des abonnements premium ("Vera Gold") qui vous donnent accès à des fonctionnalités améliorées.
                    Ces abonnements sont soumis à des conditions de paiement supplémentaires détaillées lors de l'achat.
                    Les abonnements sont généralement renouvelables automatiquement et peuvent être gérés via les paramètres de votre appareil.
                </p>

                <h3>7. Résiliation</h3>
                <p>
                    Nous pouvons résilier ou suspendre votre compte et votre accès à l'Application, à notre seule discrétion, 
                    sans préavis, pour toute violation des présentes CGU.
                </p>

                <h3>8. Exclusion de Garantie</h3>
                <p>
                    L'Application est fournie "telle quelle" et "telle que disponible", sans aucune garantie d'aucune sorte.
                </p>

                <h3>9. Limitation de Responsabilité</h3>
                <p>
                    Dans toute la mesure permise par la loi applicable, Vera ne sera pas responsable des dommages indirects, 
                    accessoires, spéciaux, consécutifs ou exemplaires.
                </p>

                <h3>10. Modifications des CGU</h3>
                <p>
                    Nous nous réservons le droit de modifier les présentes CGU à tout moment. Nous vous informerons des changements 
                    significatifs en publiant les CGU révisées sur l'Application ou par d'autres moyens de communication.
                </p>

                <h3>11. Droit Applicable</h3>
                <p>
                    Les présentes CGU sont régies et interprétées conformément aux lois de [Votre Pays/Juridiction], 
                    sans égard à ses principes de conflit de lois.
                </p>

                <h3>12. Contact</h3>
                <p>
                    Pour toute question concernant ces CGU, veuillez nous contacter à [votre email de support] ou via l'option d'aide de l'Application.
                </p>
            </div>
        </div>
    );
};

export default TermsOfServicePage;