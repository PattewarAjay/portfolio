/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'spin-360': 'spin 10s linear infinite',
        'typing': 'pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}