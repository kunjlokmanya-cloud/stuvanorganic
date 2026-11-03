import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#244F35",
        leaf: "#64844D",
        harvest: "#D2B66F",
        paper: "#F6F7F0",
        earth: "#E9E4D7",
        ink: "#303B32",
      },
    },
  },
  plugins: [],
};

export default config;
