/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#faf7f2',
          100: '#f0e9dd',
          200: '#e0d0b8',
          300: '#cbb28d',
          400: '#bb9a68',
          500: '#a97f4e',
          600: '#94693f',
          700: '#785436',
          800: '#5f442e',
          900: '#4d3828',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
