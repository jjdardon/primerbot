/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wc-primary': '#4A1D96',
        'wc-secondary': '#FF6B35',
        'wc-accent': '#00A8E8',
      }
    },
  },
  plugins: [],
}
