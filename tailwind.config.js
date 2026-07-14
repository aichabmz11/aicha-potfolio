/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#FBF7F2', alt: '#F3E9DE', dark: '#1B1714', darkAlt: '#221C18' },
        surface: { DEFAULT: '#FFFFFF', soft: '#FAF3EC', dark: '#24201C', darkSoft: '#29231E' },
        ink: { DEFAULT: '#2B2521', soft: '#6B5F56', dark: '#F3EAE1', darkSoft: '#B9AA9C' },
        rose: { DEFAULT: '#C98A9C', deep: '#B06E82', dark: '#D9A0AF', darkDeep: '#E4B4C1' },
        gold: { DEFAULT: '#C9A25D', dark: '#D8B579' },
        cream: { DEFAULT: '#F1E4D3', dark: '#2E2620' },
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl2: '22px',
      },
      boxShadow: {
        soft: '0 10px 30px -15px rgba(43,37,33,0.15)',
        lifted: '0 20px 60px -25px rgba(43,37,33,0.22)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        steamRise: {
          '0%': { opacity: 0, transform: 'translateY(0) scaleX(1)' },
          '20%': { opacity: 0.55 },
          '80%': { opacity: 0.15 },
          '100%': { opacity: 0, transform: 'translateY(-26px) scaleX(1.4)' },
        },
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        steam: 'steamRise 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
