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
          orange: "#FF7628",
          black: "#101010",
          card: "#1C1C1C",
          surface: "#262626",
          text: "#FFFFFF",
          muted: "#A3A3A3",
          success: "#22C55E",
          error: "#EF4444",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}