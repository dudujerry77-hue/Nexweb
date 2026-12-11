/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07070c',
          900: '#0d0d18',
          800: '#15152a',
          700: '#1f1f3a',
        },
        accent: {
          50: '#f1f0ff',
          100: '#e4e1ff',
          200: '#cbc4ff',
          300: '#a99aff',
          400: '#8a70ff',
          500: '#6f4dff',
          600: '#5b32f0',
          700: '#4a24cc',
          800: '#3c1ea3',
          900: '#301a7d',
          950: '#160e3a',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, transparent, rgba(7,7,12,1)), radial-gradient(ellipse at top, rgba(111,77,255,0.18), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(111,77,255,0.15), 0 8px 30px -8px rgba(111,77,255,0.35)',
        card: '0 1px 2px rgba(15,15,35,0.04), 0 8px 24px -8px rgba(15,15,35,0.12)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
