/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          black: "#141414",
          red: "#e50914"
        }
      }
    },
  },
  plugins: [],
}
