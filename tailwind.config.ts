import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        page: "var(--color-page)",
        panel: "var(--color-panel)",
        "panel-2": "var(--color-panel-2)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        link: "var(--color-link)",
        "link-visited": "var(--color-link-visited)",
        "link-red": "var(--color-link-red)",
        border: "var(--color-border)",
        "border-light": "var(--color-border-light)",
        rule: "var(--color-rule)",
        "tab-bg": "var(--color-tab-bg)",
        "tab-active": "var(--color-tab-active)",
        accent: "var(--color-accent)",
      },
      fontFamily: {
        // Match Wikipedia (Vector 2022) verbatim:
        //   body: `font-family: sans-serif`  (browser default)
        //   headings: `'Linux Libertine','Georgia','Times','Source Serif 4',serif`
        // Hoefler Text is intentionally NOT in the serif chain - including it
        // makes Mac browsers prefer it over Georgia, which is what was
        // making the headings look subtly off vs. en.wikipedia.org.
        sans: ["sans-serif"],
        serif: [
          '"Linux Libertine"',
          "Georgia",
          '"Times"',
          '"Source Serif 4"',
          "serif",
        ],
        mono: ["monospace", "monospace"],
      },
      fontSize: {
        // Wikipedia tunes around a 14px body
        wiki: ["0.875rem", { lineHeight: "1.6" }],
      },
      maxWidth: {
        article: "62rem",
      },
      boxShadow: {
        // Subtle Vector-2022 sticky-bar shadow
        topbar: "0 1px 0 rgb(0 0 0 / 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
