/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,html}"],
  theme: {
    extend: {
      colors: {
        ink: "#111318",
        "ink-soft": "#3d4148",
        "ink-muted": "#6b7078",
        paper: "#f7f6f2",
        "paper-deep": "#eeede7",
        line: "#ddd9d0",
        accent: "#2563eb",
        "accent-deep": "#1d4ed8"
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        display: [
          "Sora",
          "Inter",
          "system-ui",
          "sans-serif"
        ]
      },
      boxShadow: {
        card: "0 1px 2px rgb(17 19 24 / 0.05), 0 8px 24px -12px rgb(17 19 24 / 0.12)",
        lift: "0 2px 4px rgb(17 19 24 / 0.06), 0 16px 40px -16px rgb(17 19 24 / 0.2)"
      }
    }
  },
  plugins: []
};
