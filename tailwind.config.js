/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F1',
        'cream-dark': '#F3ECE1',
        ink: '#241F1C',
        terracotta: {
          DEFAULT: '#C1502E',
          dark: '#9C3F22',
          light: '#E38A6A',
        },
        olive: {
          DEFAULT: '#5F6F52',
          dark: '#4A5741',
        },
        gold: '#D4A24E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}