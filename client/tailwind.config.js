/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F4EFEA',
          300: '#EFE8DE',
          400: '#DECDBD',
          500: '#C9B5A3',
        },
        alabaster: '#FBF9F5',
        dustyRose: {
          50: '#FAF2F0',
          100: '#F4E2DE',
          200: '#E8CAC3',
          300: '#D4A59A',
          400: '#C38D82',
          500: '#9E675E',
          600: '#7B4C45',
        },
        charcoal: {
          900: '#141312',
          800: '#1F1D1D',
          700: '#2E2A2A',
          600: '#4A4543',
          500: '#696260',
          400: '#9E9692',
          300: '#CBC5C1',
        },
        champagne: {
          200: '#F9F1DE',
          300: '#F2DF99',
          400: '#E5C378',
          500: '#D4AF37',
          600: '#B8933D',
        },
        sage: {
          50: '#F6F8F5',
          100: '#EEF2EC',
          200: '#DDE5DA',
          500: '#8A9E82',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 40px -10px rgba(46, 42, 42, 0.08)',
        'luxury-lg': '0 25px 60px -15px rgba(46, 42, 42, 0.12)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
      },
      backgroundImage: {
        'noise-pattern': "radial-gradient(rgba(212, 165, 154, 0.1) 1px, transparent 0)",
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};
