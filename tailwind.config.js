/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef9f2',
          100: '#d9f3e2',
          200: '#b6e8cb',
          300: '#87d7aa',
          400: '#55bf84',
          500: '#2f9f66',
          600: '#23824f',
          700: '#1e6741',
          800: '#1b5135',
          900: '#18432d',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(14, 35, 24, 0.10)',
        softDark: '0 12px 30px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}

