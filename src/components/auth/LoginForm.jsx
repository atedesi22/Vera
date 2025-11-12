// src/components/auth/LoginForm.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';

const LoginForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const inputClasses = "w-full p-3 pl-10 border border-vera-border-light dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-vera-secondary focus:border-transparent dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 transition duration-150";
    const iconClasses = "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            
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
                    placeholder="Mot de passe"
                    value={formData.password}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                />
            </div>

            {/* Lien Mot de passe oublié */}
            <div className="text-right text-sm">
                <Link 
                    to="/forgot-password" 
                    className="text-vera-primary dark:text-vera-secondary hover:underline"
                >
                    Mot de passe oublié ?
                </Link>
            </div>

            {/* Bouton de Connexion */}
            <button
                type="submit"
                className="w-full py-3 bg-vera-primary hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 dark:bg-vera-secondary dark:hover:bg-amber-600"
            >
                Se Connecter
            </button>
        </form>
    );
};

export default LoginForm;