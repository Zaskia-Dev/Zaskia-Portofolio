import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#09090B",
          900: "#111115",
          800: "#18181D",
        },
        paper: {
          warm: "#F5F2EB",
          sand: "#EAE5DC",
        },
        pinkAccent: {
          300: "#F9A8D4",
          400: "#F472B6",
          500: "#EC4899",
          600: "#E11D74",
        },
      },
    },
  },
  plugins: [],
};
export default config;
