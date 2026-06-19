import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // PAWS Boutique Pet — official brand palette (manual_PA_WS.pdf)
        cream: "#F6EEE2", // Algodón — base background
        sand: "#C5B09E", // Lino — surfaces, borders, dividers
        ink: "#593527", // Espresso — primary text & headings
        cocoa: "#604238", // Cacao — buttons, primary interactive
        taupe: "#92766D", // Topo — secondary text, icons, logo color
        rose: "#CA908C", // Rosa Seco — accent, used sparingly
        sage: "#959983", // Salvia — secondary accent, alt surfaces
        paper: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        "8xl": "92rem",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(89, 53, 39, 0.25)",
        card: "0 12px 40px -12px rgba(89, 53, 39, 0.18)",
        glow: "0 0 0 1px rgba(197, 176, 158, 0.4)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
