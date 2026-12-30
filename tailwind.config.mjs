/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        paper: "#F7F6F2",
        ink: "#16181D",
        muted: "#62666F",
        line: "#E2E0D8",
        accent: "#0E7C5A",
      },
    },
  },
  plugins: [],
};

export default config;
