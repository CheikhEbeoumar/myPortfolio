/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Mona Sans Variable"', "system-ui", "sans-serif"],
      },
      colors: {
        green: "#00523B",
        gold: "#F5B800",
        red: "#D01C1F",
        paper: "#EDF3EE",
        ink: "#04261B",
      },
    },
  },
  plugins: [],
};
