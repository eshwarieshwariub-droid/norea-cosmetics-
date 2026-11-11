/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#FAF8F5',
          card: '#FFFFFF',
          primary: '#D97C8D',
          accent: '#B6869D',
          beige: '#EADCCF',
          text: '#2E2E2E',
          success: '#88A68A',
          hover: '#C66578',
          border: '#E8E8E8',
        },
        dark: {
          bg: '#121212',
          card: '#1C1C1C',
          primary: '#F0A5B6',
          accent: '#E2B8C8',
          text: '#F5F5F5',
          secondaryText: '#CFCFCF',
          cta: '#F28FA6',
          highlight: '#FFD8E3',
          border: '#303030',
        }
      },
    },
  },
  plugins: [],
}