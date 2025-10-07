const { fontFamily } = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#d87a1a",
        surface: colors.white,
        onSurface: "#ffff",
        backdrop: "rgb(0 0 0 / 0.7)",
        nav: "rgb(0 0 0 / 0.9)",
      },
      fontFamily: {
        sans: ['Gilroy', ...fontFamily.sans],
        heading: ['Gilroy', ...fontFamily.sans],
      },
      fontSize: {
        h1: ['2.25rem', '1.2'],
        h2: ['1.875rem', '1.3'],
        base: ['1rem', '1.6'],
        sm: ['0.875rem', '1.5'],
      },
    },
  },
  plugins: [],
};
