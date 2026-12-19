/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        asphalt: "#14151E",
        panel: "#1E2030",
        line: "#34364A",
        ink: "#F5F6FA",
        mute: "#A9AEC0",
        brand: { DEFAULT: "#C8262F", dark: "#9E1B23", light: "#E03A43" },
        skyblue: { DEFAULT: "#B2CEE6", dark: "#6089A6" },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', "Impact", "sans-serif"],
        body: ["Barlow", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
