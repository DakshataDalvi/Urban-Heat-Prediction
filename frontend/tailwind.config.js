/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        climate: {
          bg: '#F5F8F6',
          surface: '#FFFFFF',
          secondary: '#EEF5F1',
          forest: '#087F5B',
          darkForest: '#14532D',
          teal: '#0F9F92',
          sky: '#38BDF8',
          text: '#16352E',
          muted: '#64756F',
          border: '#DCE8E3',
          softGreen: '#DDF5EA',
          warning: '#F59E0B',
          critical: '#EF4444',
          criticalBg: '#FEF2F2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        climate: '0 1px 3px 0 rgba(22, 53, 46, 0.05), 0 1px 2px -1px rgba(22, 53, 46, 0.05)',
        climateHover: '0 4px 12px 0 rgba(8, 127, 91, 0.08)',
      }
    },
  },
  plugins: [],
}
