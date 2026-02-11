/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold-crayola': '#e4a853',
        'quick-silver': '#9e9e9e',
        gold: {
          DEFAULT: '#c9ab81',
          light: '#d4ba94',
          dark: '#b89968',
        },
        smoky: {
          1: '#0d0d0d',
          2: '#0c0c0c',
          3: '#121212',
        },
        eerie: {
          1: '#161616',
          2: '#1a1a1a',
          3: '#141414',
          4: '#212121',
        },
      },
      fontFamily: {
        'forum': ['Forum', 'cursive'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}