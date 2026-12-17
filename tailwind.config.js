/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c1422",
        copy: "#3a3344",
        muted: "#4e4658",
        blush: "#fbf6f8",
        ice: "#f4f7fb",
        rose: {
          deep: "#7a3158",
          link: "#6e3054",
        },
        line: "#f0e4ea",
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        serif: ['"Playfair Display"', "Georgia", "Cambria", "serif"],
      },
      boxShadow: {
        card: "0 18px 40px -28px rgba(80, 40, 70, 0.45)",
        lift: "0 22px 50px -24px rgba(70, 30, 60, 0.35)",
      },
    },
  },
  plugins: [],
};
