/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rapido-yellow': '#FFD700',
        'rapido-red': '#E10600',
        'jet-black': '#000000',
        'pure-white': '#FFFFFF',
        primary: {
          50: '#fffbeb',
          500: '#FFD700',
          600: '#d4af37',
          700: '#b8860b'
        },
        accent: {
          500: '#E10600',
          600: '#cc0500'
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}