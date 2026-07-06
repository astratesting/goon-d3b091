import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oxblood: "#4A0E1B",
        gold: "#C9A84C",
        ivory: "#FFF8F0",
        charcoal: "#1A1A1A",
        violet: "#2D1B3D",
        flame: "#E85D3A",
        "charcoal-light": "#2A2A2A",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Cormorant Garamond", "serif"],
        ui: ["Satoshi", "sans-serif"],
      },
      borderRadius: {
        sm: "4px",
      },
    },
  },
  plugins: [],
};
export default config;