/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(255,255,255,0.6)" },
          "50%": { boxShadow: "0 0 20px rgba(255,255,255,0.9)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease-out",
        glow: "glow 1.5s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
