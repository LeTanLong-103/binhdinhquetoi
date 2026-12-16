/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#02121f',
          900: '#041e33',
          800: '#073252',
          700: '#0a4a75',
          600: '#0e699e',
          500: '#1689c7',
        },
        jade: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        sun: {
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
        },
        pearl: '#f8fafc',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        cinematic: '0 25px 60px -15px rgba(2, 18, 31, 0.75)',
        gold: '0 10px 35px -5px rgba(250, 204, 21, 0.3)',
        jade: '0 10px 35px -5px rgba(45, 212, 191, 0.25)',
      },
    },
  },
  plugins: [],
};
