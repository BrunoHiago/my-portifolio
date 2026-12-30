/** @type {import('tailwindcss').Config} */
const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        paper: themed("paper"),
        surface: themed("surface"),
        ink: themed("ink"),
        muted: themed("muted"),
        line: themed("line"),
        accent: themed("accent"),
        code: themed("code"),
        "code-fg": themed("code-fg"),
      },
    },
  },
  plugins: [],
};

export default config;
