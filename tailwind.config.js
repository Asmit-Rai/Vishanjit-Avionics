/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0056b3", // Example primary color
        secondary: "#00a8e8", // Example secondary color
      },
      fontFamily: {
        sans: ['"Exo 2"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
