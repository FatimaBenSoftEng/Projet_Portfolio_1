/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#E4C06A',
          DEFAULT: '#C59B4E',
          dark: '#966D2F',
        },
        secondary: {
          light: '#B8B8B8',
          DEFAULT: '#FFFFFF',
          dark: '#2D3439',
        },
        accent: {
          DEFAULT: '#111619',
        },
        gold: {
          50: '#F8EFD8',
          100: '#EFD8A5',
          500: '#C59B4E',
          700: '#966D2F',
          900: '#111619',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(197, 155, 78, 0.35)' },
          '100%': { boxShadow: '0 0 20px rgba(197, 155, 78, 0.5), 0 0 30px rgba(150, 109, 47, 0.3)' },
        }
      }
    },
  },
  plugins: [],
}
