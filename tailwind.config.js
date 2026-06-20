/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAFAF8",
          dark: "#11151C",
        },
        ink: {
          DEFAULT: "#14181F",
          dark: "#E9ECF1",
        },
        brand: {
          50: "#EEF2F8",
          100: "#D6E0EE",
          300: "#7C97B8",
          500: "#1F3A5F",
          600: "#172D49",
          700: "#101F33",
        },
        pass: {
          DEFAULT: "#2E7D5B",
          soft: "#E4F1EA",
        },
        amber: {
          DEFAULT: "#C9821B",
          soft: "#F8EBD8",
        },
        line: {
          DEFAULT: "#DDD9CE",
          dark: "#283140",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
