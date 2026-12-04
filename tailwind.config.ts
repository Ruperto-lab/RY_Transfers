import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta suave. Los nombres vienen del diseño original:
        // cream = blanco suave | cream-deep = arena | forest = verde selva (texto/botones)
        // blossom = dorado cálido | blossom-deep = naranja acento
        cream: "#FBFAF7",
        "cream-deep": "#F2EFE8",
        forest: "#24503C",
        "forest-deep": "#1B3A2C",
        blossom: "#EBC27A",
        "blossom-deep": "#D9822B",
        charcoal: "#2A2622",
        gold: "#C99A3B",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-work-sans)", "sans-serif"],
      },
      keyframes: {
        crawl: {
          "0%": { transform: "translateX(-200px)" },
          "100%": { transform: "translateX(100vw)" },
        },
        hop: {
          "0%, 100%": { transform: "translateY(0)" },
          "25%": { transform: "translateY(-26px)" },
          "50%": { transform: "translateY(0)" },
          "75%": { transform: "translateY(-16px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        fly: {
          "0%": { transform: "translate(-160px, 0)" },
          "50%": { transform: "translate(50vw, -26px)" },
          "100%": { transform: "translate(110vw, 0)" },
        },
        fall: {
          "0%": { transform: "translateY(-40px) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "100%": {
            transform: "translateY(560px) rotate(320deg)",
            opacity: "0",
          },
        },
      },
      animation: {
        crawl: "crawl 90s linear infinite",
        hop: "hop 0.9s ease-out 1",
        sway: "sway 4s ease-in-out infinite",
        fly: "fly 16s linear infinite",
        fall: "fall linear infinite",
      },
      borderRadius: {
        DEFAULT: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
