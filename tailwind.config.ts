import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2D6A4F",
          light: "#40916C",
          dark: "#1B4332",
        },
        secondary: {
          DEFAULT: "#D4A373",
          light: "#E9C46A",
          dark: "#B07D48",
        },
        accent: "#FEFAE0",
        dark: "#1B1B1B",
        cream: "#FFF8F0",
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        display: ["Cormorant Garamond", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
