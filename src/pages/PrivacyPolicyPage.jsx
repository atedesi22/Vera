// src/pages/PrivacyPolicyPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShieldAlt } from 'react-icons/fa';

const PrivacyPolicyPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300">
            {/* Header */}
            <div className="p-4 flex items-center shadow-sm bg-white dark:bg-gray-800 border-b border-vera-border-light dark:border-gray-700">
                <button onClick={() => navigate(-1)} className="text-2xl text-vera-text-dark dark:text-gray-300 hover:opacity-80 transition">
                    <FaArrowLeft />
                </button>
                <h1 className="font-poppins text-xl font-bold ml-4">Politique de Confidentialité</h1>
            </div>
            
            <div className="w-full max-w-xl mx-auto p-4 md:p-8 prose dark:prose-invert">
                <h2 className="font-poppins text-2xl font-bold text-vera-primary dark:text-vera-secondary mb-4 flex items-center">
                    <FaShieldAlt className="mr-2" /> Politique de Confidentialité de Vera Dating App
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    Dernière mise à jour : 1er Mars 2024
                </p>

                <h3>1. Introduction</h3>
                <p>
                    Votre vie privée est une priorité absolue pour Vera. Cette Politique de Confidentialité 
                    décrit comment Vera (ci-après "nous", "notre", "nos") collecte, utilise et partage 
                    vos informations personnelles lorsque vous utilisez notre application mobile 
                    (ci-après l'"Application"). En utilisant l'Application, vous consentez à la collecte 
                    et à l'utilisation de vos informations conformément à cette politique.
                </p>

                <h3>2. Informations que Nous Collectons</h3>
                <p>Nous collectons les types d'informations suivants :</p>
                <ul>
                    <li>
                        **Informations de Profil :** Nom (ou pseudonyme), date de naissance, sexe, 
                        photos, "Badge d'Intention", informations du "Mur de la Culture" (point de débat, 
                        découvertes, lieu idéal, langage de l'amour), intérêts, biographie, localisation (si activée).
                    </li>
                    <li>
                        **Informations d'Utilisation :** Comment vous interagissez avec l'Application, 
                        les profils que vous consultez, les matchs que vous faites, les messages envoyés.
                    </li>
                    <li>
                        **Informations Techniques :** Adresse IP, type d'appareil, identifiants uniques, 
                        données de crash, données de performance de l'application.
                    </li>
                    <li>
                        **Informations de Localisation :** Avec votre consentement explicite, nous collectons 
                        des données de localisation précises pour les fonctionnalités comme "Alerte Croisée".
                    </li>
                </ul>

                <h3>3. Comment Nous Utilisons Vos Informations</h3>
                <p>Nous utilisons vos informations pour :</p>
                <ul>
                    <li>Fournir et améliorer l'Application et ses services.</li>
                    <li>Créer et gérer votre profil utilisateur.</li>
                    <li>Faciliter les correspondances (matching) entre utilisateurs.</li>
                    <li>Communiquer avec vous (notifications, mises à jour, support client).</li>
                    <li>Assurer la sécurité et l'intégrité de l'Application.</li>
                    <li>Analyser l'utilisation de l'Application pour des améliorations futures.</li>
                    <li>Répondre aux obligations légales et réglementaires.</li>
                </ul>

                <h3>4. Partage de Vos Informations</h3>
                <p>Nous pouvons partager vos informations avec :</p>
                <ul>
                    <li>
                        **Autres Utilisateurs :** Les informations de votre profil (nom, photos, bio, 
                        Mur de la Culture, etc.) sont visibles par d'autres utilisateurs de Vera.
                    </li>
                    <li>
                        **Prestataires de Services :** Des tiers qui nous aident à exploiter l'Application 
                        (hébergement, analyse, support client, traitement des paiements).
                    </li>
                    <li>
                        **Exigences Légales :** Si la loi l'exige ou pour protéger nos droits et la sécurité de nos utilisateurs.
                    </li>
                    <li>
                        **Transferts d'Entreprise :** En cas de fusion, acquisition ou vente d'actifs.
                    </li>
                </ul>

                <h3>5. Vos Droits</h3>
                <p>Conformément au RGPD et aux lois sur la protection des données applicables, vous disposez des droits suivants :</p>
                <ul>
                    <li>**Droit d'Accès :** Accéder aux données personnelles que nous détenons sur vous.</li>
                    <li>**Droit de Rectification :** Corriger toute information inexacte.</li>
                    <li>**Droit à l'Effacement :** Demander la suppression de vos données personnelles.</li>
                    <li>**Droit à la Limitation du Traitement :** Demander la limitation du traitement de vos données.</li>
                    <li>**Droit d'Opposition :** Vous opposer au traitement de vos données.</li>
                    <li>**Droit à la Portabilité :** Recevoir vos données dans un format structuré et transmissible.</li>
                </ul>
                <p>
                    Pour exercer ces droits, veuillez nous contacter à [votre email de support].
                </p>

                <h3>6. Sécurité des Données</h3>
                <p>
                    Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées 
                    pour protéger vos données personnelles contre l'accès non autorisé, la divulgation, l'altération ou la destruction.
                </p>

                <h3>7. Modifications de Cette Politique</h3>
                <p>
                    Nous pouvons mettre à jour notre Politique de Confidentialité de temps à autre. Nous vous informerons 
                    de tout changement en publiant la nouvelle politique sur cette page et en mettant à jour la "Date de 
                    dernière mise à jour".
                </p>

                <h3>8. Contact</h3>
                <p>
                    Pour toute question concernant cette Politique de Confidentialité, veuillez nous contacter à 
                    [votre email de support] ou via l'option d'aide de l'Application.
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;