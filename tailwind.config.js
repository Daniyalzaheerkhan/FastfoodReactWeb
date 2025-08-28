/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#000000',      // Black
        accent: '#ff3b3b',       // Red
        highlight: '#ffd580',    // Light orange
      },
    },
  },
  plugins: [],
};
