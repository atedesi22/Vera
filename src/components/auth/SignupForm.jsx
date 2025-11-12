// src/components/auth/SignupForm.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';

const SignupForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        // Ajoutez d'autres champs si nécessaire (ex: date de naissance, genre)
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Vérification simple
        if (formData.password !== formData.confirmPassword) {
            alert("Les mots de passe ne correspondent pas !");
            return;
        }
        onSubmit(formData);
    };

    const inputClasses = "w-full p-3 pl-10 border border-vera-border-light dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-secondary focus:border-transparent dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 transition duration-150";
    const iconClasses = "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Nom Complet */}
            <div className="relative">
                <FaUser className={iconClasses} />
                <input
                    type="text"
                    name="fullName"
                    placeholder="Nom complet"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                />
            </div>

            {/* Email */}
            <div className="relative">
                <FaEnvelope className={iconClasses} />
                <input
                    type="email"
                    name="email"
                    placeholder="Adresse Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                />
            </div>

            {/* Mot de Passe */}
            <div className="relative">
                <FaLock className={iconClasses} />
                <input
                    type="password"
                    name="password"
                    placeholder="Mot de passe (min. 8 caractères)"
                    value={formData.password}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                    minLength="8"
                />
            </div>

            {/* Confirmation Mot de Passe */}
            <div className="relative">
                <FaLock className={iconClasses} />
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirmer le mot de passe"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                    minLength="8"
                />
            </div>

            {/* Checkbox CGU */}
            <div className="flex items-center">
                <input 
                    id="terms" 
                    type="checkbox" 
                    required 
                    className="h-4 w-4 text-vera-primary rounded border-gray-300 focus:ring-vera-secondary" 
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-vera-text-dark dark:text-gray-400">
                    J'accepte les <Link to="/cgu" className="text-vera-primary hover:underline">Conditions Générales d'Utilisation</Link>.
                </label>
            </div>

            {/* Bouton d'Inscription */}
            <button
                type="submit"
                className="w-full py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600"
            >
                S'inscrire et Commencer
            </button>
        </form>
    );
};

export default SignupForm;