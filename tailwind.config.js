/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050816",
          900: "#0A1026",
          800: "#121B3A",
        },
        royal: {
          500: "#7C3AED",
          600: "#6D28D9",
        },
        electric: {
          500: "#2563EB",
          400: "#3B82F6",
        },
        lavender: {
          300: "#C4B5FD",
          200: "#DDD6FE",
        },
        cyanaccent: {
          400: "#22D3EE",
          500: "#06B6D4",
        },
      },
      fontFamily: {
        sans: ["Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
