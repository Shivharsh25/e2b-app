/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a', // Deep navy
          light: '#1e293b',
        },
        emerald: {
          DEFAULT: '#10b981', // Modern emerald/green
          dark: '#059669',
          light: '#34d399',
        },
        ai: '#3b82f6',
        warning: '#f59e0b',
        critical: '#ef4444',
        success: '#10b981',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
