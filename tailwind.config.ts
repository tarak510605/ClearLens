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
        // Google Material Design 3 palette
        google: {
          blue: "#1a73e8",
          blueDark: "#1557b0",
          blueSoft: "#e8f0fe",
          green: "#34a853",
          greenSoft: "#e6f4ea",
          yellow: "#f9ab00",
          yellowSoft: "#fef7e0",
          red: "#ea4335",
          redSoft: "#fce8e6",
        },
        ink: {
          900: "#202124",
          700: "#3c4043",
          500: "#5f6368",
          300: "#80868b",
          100: "#dadce0",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f8f9fa",
          muted: "#f1f3f4",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px 0 rgba(60,64,67,0.06), 0 1px 3px 1px rgba(60,64,67,0.08)",
        card: "0 1px 3px rgba(60,64,67,0.08), 0 4px 12px rgba(60,64,67,0.06)",
        hover: "0 2px 6px rgba(60,64,67,0.12), 0 8px 24px rgba(60,64,67,0.12)",
        float: "0 8px 30px rgba(60,64,67,0.14)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
