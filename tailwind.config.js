/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pawOrange: "#F4A340", // Amber Accent (replacing old orange)
        tealVitality: "#00B2A9", // Teal Vitality (updated)
        midnight: "#0F1F3D", // Midnight Navy (updated)
        accentWarm: "#F5EFE6", // Warm Sand (replacing old accent)
        softIvory: "#FDFAF6", // Soft Ivory (new background)
        amberAccent: "#F4A340",
        warmSand: "#F5EFE6",
        midnightNavy: "#0F1F3D",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Sora", "sans-serif"],
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
      },
    },
  },
  plugins: [],
}
