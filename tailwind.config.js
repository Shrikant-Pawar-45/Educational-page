/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Professional Color Palette
        custom: {
          darkNavy: '#1e293b',
          lightNavy: '#334155',
          paleBlue: '#e2e8f0',
          lightGray: '#f1f5f9',
          softGray: '#cbd5e1',
        },
        // Clean White & Gray Theme - Primary
        primary: {
          50: '#ffffff', // Pure white
          100: '#fafafa', // Off white
          200: '#f5f5f5', // Light gray
          300: '#e5e5e5', // Medium light gray
          400: '#d4d4d4', // Medium gray
          500: '#a3a3a3', // Professional gray
          600: '#737373', // Medium dark gray
          700: '#525252', // Dark gray
          800: '#404040', // Darker gray
          900: '#262626', // Darkest gray
        },
        secondary: {
          50: '#eff6ff', // Very light blue
          100: '#dbeafe', // Light blue
          200: '#bfdbfe', // Medium light blue
          300: '#93c5fd', // Light blue
          400: '#60a5fa', // Medium blue
          500: '#3b82f6', // Professional blue
          600: '#2563eb', // Main blue
          700: '#1d4ed8', // Dark blue
          800: '#1e40af', // Darker blue
          900: '#1e3a8a', // Darkest blue
        },

        accent: {
          50: '#f8faff', // Very light purple
          100: '#f1f5ff', // Light purple
          200: '#e2e8ff', // Medium light purple
          300: '#c7d2fe', // Light purple
          400: '#a5b4fc', // Medium purple
          500: '#8b5cf6', // Professional purple
          600: '#7c3aed', // Main purple
          700: '#6d28d9', // Dark purple
          800: '#5b21b6', // Darker purple
          900: '#4c1d95', // Darkest purple
          950: '#2e1065', // Deepest purple
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e', // Professional Green
          600: '#16a34a', // Success Green
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b', // Professional Orange
          600: '#d97706', // Warning Orange
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        error: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef', // Professional Magenta
          600: '#c026d3', // Error Magenta
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373', // Professional Gray
          600: '#525252',
          700: '#404040', // Corporate Gray
          800: '#262626',
          900: '#171717', // Dark Professional
          950: '#0a0a0a',
        },
        // Button Colors - White Theme
        button: {
          50: '#ffffff', // Pure white
          100: '#fafafa', // Off white
          200: '#f5f5f5', // Very light gray
          300: '#e5e5e5', // Light gray hover
          400: '#d4d4d4', // Medium gray active
          500: '#ffffff', // Default button white
          600: '#f5f5f5', // Button hover
          700: '#e5e5e5', // Button active
          800: '#d4d4d4', // Button border
          900: '#262626', // Button text
        },
        
        // Purple Gradient Background Colors
        'gradient-start': '#4e54c8', // Purple start
        'gradient-end': '#8f94fb', // Purple end
        'hero-white': '#ffffff',
        'hero-purple': '#4e54c8',
        
        // Clean Professional Backgrounds
        'bg-light': '#ffffff',
        'bg-muted': '#fafafa',
        'bg-accent': '#eff6ff',
        'card-light': '#ffffff',
        'card-elevated': '#fafafa',
        'text-primary': '#262626',
        'text-secondary': '#525252',
        'text-muted': '#737373',
        
        // Clean Professional Dark Mode
        'bg-dark': '#262626',
        'bg-dark-muted': '#404040',
        'bg-dark-accent': '#525252',
        'card-dark': '#404040',
        'card-dark-elevated': '#525252',
        'text-dark-primary': '#ffffff',
        'text-dark-secondary': '#fafafa',
        'text-dark-muted': '#e5e5e5',
      },
      fontFamily: {
        'heading': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'bounce-gentle': 'bounceGentle 0.6s ease-out',
        'cyber-flicker': 'cyberFlicker 2s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'neon-glow': 'neonGlow 1.5s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceGentle: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '50%': { transform: 'translateY(-5px)', opacity: '0.5' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        cyberFlicker: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(78, 84, 200, 0.5)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 40px rgba(143, 148, 251, 0.8)' },
        },
        neonGlow: {
          '0%': { textShadow: '0 0 10px rgba(124, 58, 237, 0.5), 0 0 20px rgba(124, 58, 237, 0.3)' },
          '100%': { textShadow: '0 0 20px rgba(124, 58, 237, 0.8), 0 0 40px rgba(124, 58, 237, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
