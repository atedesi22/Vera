import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import  tailwindcss  from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs de Vera
        'vera-primary': '#0A6847',      // Vert Émeraude Profond
        'vera-secondary': '#D2B48C',    // Or Ancien / Cuivre Doux
        'vera-bg-light': '#F8F8F8',     // Blanc cassé / Crème Clair
        'vera-text-dark': '#333333',    // Gris Anthracite / Graphite
        'vera-border-light': '#E0E0E0', // Gris Clair
        // Couleurs de statut
        'vera-success': '#6B8E23',
        'vera-alert': '#FFD700',
        'vera-error': '#B22222',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'lato': ['Lato', 'sans-serif'],
      }
    },
  },
  plugins: [
    react(),
    tailwindcss()
  ],
})