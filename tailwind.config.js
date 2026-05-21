/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',     // Primary blue for main buttons
          gold: '#F59E0B',     // Gold for the Upgrade button
          bg: '#F8FAFC',       // Light page background
          card: '#FFFFFF',     // White for cards
          textMain: '#111827', // Dark text for headings
          textMuted: '#6B7280',// Gray text for labels and placeholders
          border: '#E5E7EB',   // Light gray for borders
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}