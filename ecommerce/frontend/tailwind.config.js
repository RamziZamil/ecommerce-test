/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4a3728",
          light: "#6b5344",
          dark: "#3d2e22",
        },
        accent: {
          DEFAULT: "#b8956a",
          light: "#d4c4a8",
          dark: "#96784f",
        },
        burgundy: {
          DEFAULT: "#6b3d3d",
          light: "#8a5555",
        },
        muted: {
          DEFAULT: "#9a8f84",
          dark: "#736a62",
        },
        cream: "#f7f3eb",
        parchment: "#ede6da",
        ink: "#2a2420",
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        slideUp: "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
