// src/pages/ProfileCreationPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileStep1BasicInfo from '../components/profile/ProfileStep1_BasicInfo';
import ProfileStep2Photos from '../components/profile/ProfileStep2_Photos';
import ProfileStep3Intent from '../components/profile/ProfileStep3_Intent';
import ProfileStep4CultureWall from '../components/profile/ProfileStep4_CultureWall';
import ProfileStep5Interests from '../components/profile/ProfileStep5_Interests';
import ProfileCreationSummary from '../components/profile/ProfileCreationSummary';
import { FaUserCircle, FaCamera, FaHeart, FaBookOpen, FaPuzzlePiece, FaCheckCircle } from 'react-icons/fa';

const ProfileCreationPage = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [profileData, setProfileData] = useState({
        // Initialisation des données du profil
        firstName: '',
        lastName: '',
        age: '',
        gender: '',
        location: { lat: null, lng: null, address: '' },
        photos: [], // Array of URLs
        intent: '', // Badge d'Intention
        cultureWall: {
            debatePoint: '',
            lastDiscoveries: [], // Array of { type: 'book', title: '...' }
            idealPlace: '',
            loveLanguage: ''
        },
        interests: [], // Array of strings
    });

    const totalSteps = 6; // Inclut le résumé/validation finale

    const handleNext = (newData) => {
        setProfileData(prev => ({ ...prev, ...newData }));
        if (currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Dernière étape (résumé)
            // Ici, vous enverriez toutes les données du profil au backend Laravel
            console.log("Profil complet soumis :", profileData);
            alert("Profil créé avec succès ! Redirection vers le tableau de bord.");
            navigate('/dashboard'); // Rediriger l'utilisateur vers son dashboard
        }
    };

    const handlePrev = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const ProgressBar = ({ current, total }) => {
        const progress = (current / total) * 100;
        const steps = [
            { id: 1, icon: <FaUserCircle />, label: "Base" },
            { id: 2, icon: <FaCamera />, label: "Photos" },
            { id: 3, icon: <FaHeart />, label: "Intention" },
            { id: 4, icon: <FaBookOpen />, label: "Culture" },
            { id: 5, icon: <FaPuzzlePiece />, label: "Intérêts" },
            { id: 6, icon: <FaCheckCircle />, label: "Fini" },
        ];
        
        return (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-8 relative">
                <div 
                    className="bg-vera-primary h-2 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${progress}%` }}
                ></div>
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-2">
                    {steps.map(step => (
                        <div key={step.id} className={`flex flex-col items-center -mt-10 ${current >= step.id ? 'text-vera-primary dark:text-vera-secondary' : 'text-gray-400 dark:text-gray-500'}`}>
                            {step.icon}
                            <span className="text-xs mt-1 hidden sm:block">{step.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col items-center bg-vera-bg-light dark:bg-gray-900 text-vera-text-dark dark:text-gray-100 transition-colors duration-300 p-4">
            <div className="w-full max-w-4xl bg-white dark:bg-gray-800 p-6 md:p-10 rounded-xl shadow-2xl mt-8 mb-8">
                <div className="text-center mb-8">
                    <img 
                        src="/vera-logo.png" 
                        alt="Vera Logo" 
                        className="h-10 mx-auto mb-2" 
                    />
                    <h1 className="font-poppins text-3xl font-bold text-vera-primary dark:text-vera-secondary">
                        Création de votre Profil Vera
                    </h1>
                    <p className="text-vera-text-dark dark:text-gray-400 mt-2">
                        Étape {currentStep} sur {totalSteps}
                    </p>
                </div>

                <ProgressBar current={currentStep} total={totalSteps} />

                <div className="mt-12">
                    {currentStep === 1 && <ProfileStep1BasicInfo data={profileData} onNext={handleNext} />}
                    {currentStep === 2 && <ProfileStep2Photos data={profileData} onNext={handleNext} onPrev={handlePrev} />}
                    {currentStep === 3 && <ProfileStep3Intent data={profileData} onNext={handleNext} onPrev={handlePrev} />}
                    {currentStep === 4 && <ProfileStep4CultureWall data={profileData} onNext={handleNext} onPrev={handlePrev} />}
                    {currentStep === 5 && <ProfileStep5Interests data={profileData} onNext={handleNext} onPrev={handlePrev} />}
                    {currentStep === 6 && <ProfileCreationSummary data={profileData} onNext={handleNext} onPrev={handlePrev} />}
                </div>
            </div>
        </div>
    );
};

export default ProfileCreationPage;