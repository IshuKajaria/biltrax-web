/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1e2a4a",
          dark: "#141d35",
        },
        gold: {
          DEFAULT: "#c9962e",
        },
        cream: {
          DEFAULT: "#f5f1e8",
        },
      },
    },
  },
  plugins: [],
};
