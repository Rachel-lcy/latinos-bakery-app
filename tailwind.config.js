/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {

        sans: ["var(--font-baloo2)", ...defaultTheme.fontFamily.sans],

        baloo2: ["var(--font-baloo2)", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
