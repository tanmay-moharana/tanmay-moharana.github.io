import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Single brand accent. `ink` is the darker light-mode shade (6:1 on the page background).
        accent: { DEFAULT: "#8b93ff", ink: "#4a51c4" },
      },
    },
  },
  plugins: [],
};
export default config;
