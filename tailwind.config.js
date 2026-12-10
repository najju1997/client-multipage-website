/** @type {import('tailwindcss').Config} */
export const content = ['./index.html', './src/**/*.{js,jsx,ts,tsx}'];
export const theme = {
  extend: {
    colors: {
      ink: '#0B1F33',
      navy: { DEFAULT: '#0B2A4A', 800: '#0F3560', 700: '#16467D' },
      brand: { DEFAULT: '#0E6E7E', dark: '#0A5562', light: '#E3F1F3' },
      sage: { DEFAULT: '#3F6B52', dark: '#2F5340', light: '#E8F0EA' },
      gold: { DEFAULT: '#B8923A', light: '#F4ECD8' },
      paper: '#F6F5F1',
      line: '#E3E0D8',
      slate2: '#47566A',
    },
    fontFamily: {
      sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
      display: ['Fraunces', 'Georgia', 'serif'],
    },
    boxShadow: {
      card: '0 1px 2px rgba(11,31,51,.06), 0 8px 24px -12px rgba(11,31,51,.18)',
      lift: '0 2px 4px rgba(11,31,51,.06), 0 18px 40px -16px rgba(11,31,51,.28)',
    },
  },
};
export const plugins = [];
