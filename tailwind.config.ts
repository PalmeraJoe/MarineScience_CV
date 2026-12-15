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
        /* IMR brand — #34c6f4 accent, deep Indo-Pacific blue */
        ocean: {
          950: "#02080f",
          900: "#071018",
          800: "#0c4a6e",
          700: "#155e75",
          600: "#0891b2",
          500: "#22b8e6",
          400: "#34c6f4",
          300: "#7dd3fc",
        },
        coral: {
          500: "#f97316",
          400: "#fb923c",
        },
        reef: {
          sand: "#fef3c7",
          shallow: "#a5f3fc",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        "reef-shimmer": "reef-shimmer 8s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "reef-shimmer": {
          "0%": { opacity: "0.4" },
          "100%": { opacity: "0.85" },
        },
      },
      boxShadow: {
        imr: "0 4px 24px rgba(52, 198, 244, 0.15)",
        "imr-lg": "0 8px 40px rgba(52, 198, 244, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
