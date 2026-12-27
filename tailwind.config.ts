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
          50: "#FBF8F3",
          100: "#F6EFE4",
          200: "#EDD9BE",
          300: "#DFC095",
          400: "#CCA472",
          500: "#B38E5D",
          600: "#967448",
          700: "#7A5D38",
          800: "#634B2D",
          900: "#4F3C24",
          950: "#2D2113",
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
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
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
