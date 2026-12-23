/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#2563EB", hover: "#1D4ED8" },
        navy: "#0B1F3A",
        page: "#F5F7FB",
        ink: "#0F172A",
        line: "#E2E8F0",
        muted: "#64748B",
        success: "#16A34A",
        danger: "#DC2626",
      },
      borderRadius: { card: "16px" },
      boxShadow: {
        card: "0 1px 3px rgba(15,23,42,0.06), 0 4px 12px rgba(15,23,42,0.04)",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0, transform: "translateY(4px)" }, to: { opacity: 1, transform: "none" } },
        bounceDot: { "0%,80%,100%": { transform: "translateY(0)" }, "40%": { transform: "translateY(-4px)" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        fadeIn: "fadeIn .25s ease-out",
        bounceDot: "bounceDot 1s infinite",
      },
    },
  },
  plugins: [],
}
