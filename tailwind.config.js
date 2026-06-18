/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dutchie: {
          green: '#00C58E',
          dark: '#1A1A2E',
          gray: '#6B7280',
        }
      }
    },
  },
  plugins: [],
}
