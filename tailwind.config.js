/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C17B68',
        secondary: '#8B6F5C',
        accent: '#B8956A',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#2C2420',
        'text-muted': '#6B5D56',
        border: '#E5DDD5',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Nunito', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
        relaxed: '1.7',
      },
    },
  },
  plugins: [],
}
