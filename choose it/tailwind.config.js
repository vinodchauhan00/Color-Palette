/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        colors:{
            "primary":"#202020",
            "secondary":"#FFFFFF",
        },
        BoarderRadius:{
            md: "7px",
        },
    },

  },
  plugins: [],
}
