/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0f0f0f',
        primary: '#ef4444',
        secondary: '#1f1f1f',
        textlight: '#f3f4f6',
        accent: '#b91c1c',
        glass: 'rgba(20, 20, 20, 0.65)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        concave: '1.25rem',
        xl: '1.5rem',
        '2xl': '2rem',
      },
      boxShadow: {
        glow: '0 0 20px rgba(239, 68, 68, 0.6)',
        glowLg: '0 0 30px rgba(239, 68, 68, 0.8)',
        innerGlass: 'inset 0 0 10px rgba(255,255,255,0.1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(15px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        wave: {
          '0%, 100%': { height: '10px' },
          '50%': { height: '30px' },
        },
        pulseRed: {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.7 },
          '50%': { transform: 'scale(1.2)', opacity: 1 },
        },
        slideIn: {
          '0%': { transform: 'translateX(-50px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        wave: 'wave 1s infinite ease-in-out',
        pulseRed: 'pulseRed 1.2s infinite ease-in-out',
        slideIn: 'slideIn 0.8s ease-out forwards',
      },
      transitionProperty: {
        height: 'height',
        spacing: 'margin, padding',
        glow: 'box-shadow, transform',
      },
    },
  },
  plugins: [], // no plugins needed
};

