/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    `./src/pages/**/*.{js,jsx,ts,tsx}`,
    `./src/components/**/*.{js,jsx,ts,tsx}`,
  ],
  theme: {
    extend: {
      fontFamily: {
        title: ["Tangerine", "cursive"],
        serif: ["Lora", "Georgia", "serif"],
      },
      colors: {
        gold: "#ffe3a3",
      },
    },
  },
  plugins: [],
};
