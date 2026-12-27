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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
          950: "#042F2E",
        },
        navy: {
          900: "#141416",
          950: "#09090B",
        },
        paper: {
          DEFAULT: "#FAF8F5",
          warm: "#F5F2EC",
          border: "#EAE6DF",
        }
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Geist", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        serif: ["var(--font-geist-sans)", "Geist", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.06em",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.04)",
        luxury: "0 10px 30px -10px rgba(0,0,0,0.08)",
        soft: "0 4px 20px -2px rgba(0,0,0,0.05)",
      }
    },
  },
  plugins: [],
};
export default config;
