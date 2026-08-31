import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'strawberry-red': '#C62828',
        'deep-crimson': '#8B0000',
        'glow-gold': '#FFD700',
        'strawberry-accent': '#FF2A55',
        'dark-base': '#080404',
        'dark-card': '#140A0A',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at center, rgba(139, 0, 0, 0.35) 0%, rgba(8, 4, 4, 1) 75%)',
        'crimson-glow': 'radial-gradient(circle at 50% 50%, rgba(198, 40, 40, 0.4) 0%, transparent 70%)',
      },
      boxShadow: {
        'red-glow': '0 0 40px -10px rgba(198, 40, 40, 0.5)',
        'gold-glow': '0 0 30px -5px rgba(255, 215, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
