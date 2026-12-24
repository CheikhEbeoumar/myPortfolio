/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/*.{js,jsx}", "./src/desktop/*.jsx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Mona Sans Variable"', "system-ui", "sans-serif"],
      },
      colors: {
        page: "#EFF2F0",
        ink: "#0D1511",
        muted: "#56615B",
        green: "#00694B",
        mint: "#D9EFE4",
        gold: "#F9C52B",
      },
    },
  },
  plugins: [],
};
