/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#386641', // Dark Earthy Green
        secondary: '#F6F4F1', // Light Beige
        accent: '#BC6C25', // Warm Natural Orange
        'base-content': '#2A3D45', // Dark text color
        gray: {
          50: '#F6F4F1',
          100: '#EAE7E2',
          200: '#D6D1C9',
          300: '#C2BAB1',
          400: '#9E9389',
          500: '#7A6C61',
          600: '#62564E',
          700: '#49413A',
          800: '#312B27',
          900: '#181613',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
};
