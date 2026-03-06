/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#1A1A1A',
        gold: '#C9A84C',
        'gold-light': '#D4B96A',
        'gold-dark': '#A8893D',
        dark: '#0D0D0D',
        'dark-gray': '#2A2A2A',
        'medium-gray': '#4A4A4A',
      },
      fontFamily: {
        heading: ['Oswald', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
