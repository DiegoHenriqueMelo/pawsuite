/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pawOrange: "#F4A340",
        tealVitality: "#00B2A9",
        midnight: "#0F1F3D",
        accentWarm: "#F5EFE6",
        softIvory: "#FDFAF6",
        amberAccent: "#F4A340",
        warmSand: "#F5EFE6",
        midnightNavy: "#0F1F3D",
        // Tons de apoio para profundidade
        abyss: "#070E1C",
        deepNavy: "#0A1629",
        tealGlow: "#3FD9CF",
        amberGlow: "#FFC876",
        blush: "#FF8A7A",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Sora", "system-ui", "sans-serif"],
      },
      // A escala padrão pula de 5 em 5 (e nem sempre); a hierarquia de texto
      // desta landing depende de degraus intermediários como /45, /55 e /65.
      opacity: Object.fromEntries(
        Array.from({ length: 21 }, (_, i) => [i * 5, String(i * 5 / 100)]).concat(
          [[12, "0.12"], [35, "0.35"], [45, "0.45"], [55, "0.55"], [65, "0.65"], [85, "0.85"]]
        )
      ),
      boxShadow: {
        glow: "0 0 0 1px rgba(0,178,169,.2), 0 20px 60px -15px rgba(0,178,169,.35)",
        amber: "0 20px 60px -15px rgba(244,163,64,.45)",
        lift: "0 30px 60px -20px rgba(15,31,61,.25)",
        soft: "0 2px 8px -2px rgba(15,31,61,.06), 0 12px 32px -12px rgba(15,31,61,.12)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(rgba(15,31,61,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(15,31,61,.045) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" },
        },
        floatSoft: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        drift: {
          "0%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(6%,-8%) scale(1.12)" },
          "66%": { transform: "translate(-7%,5%) scale(.92)" },
          "100%": { transform: "translate(0,0) scale(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(.85)", opacity: ".6" },
          "70%": { transform: "scale(1.35)", opacity: "0" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
        sweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        blink: {
          "0%,49%": { opacity: "1" },
          "50%,100%": { opacity: "0" },
        },
        pawWalk: {
          "0%": { opacity: "0", transform: "translateY(6px) scale(.8)" },
          "15%": { opacity: "1", transform: "translateY(0) scale(1)" },
          "70%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        float: "float 7s ease-in-out infinite",
        "float-soft": "floatSoft 4.5s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulseRing 2.4s cubic-bezier(.24,.6,.35,1) infinite",
        sweep: "sweep 1.1s ease-out",
        blink: "blink 1.05s step-end infinite",
      },
    },
  },
  plugins: [],
}
