/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'coffee-dark': '#0f0907',
        'coffee-espresso': '#160e0b',
        'coffee-chocolate': '#221511',
        'coffee-caramel': '#c88a58',
        'coffee-gold': '#d4a373',
        'coffee-amber': '#e08738',
        'coffee-cream': '#faf6f0',
        'coffee-beige': '#e8dec8',
        'coffee-muted': '#d8cebe',
        'espresso-text': '#1c120e',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
