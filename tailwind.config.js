/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#111827",
        "vibrant-violet": "#7C3AED",
        white: "#FFFFFF",
        "soft-lavender": "#F5F3FF",
        green: "#22C55E",
        orange: "#F97316",
        red: "#EF4444",
      },
      fontFamily: {
        sans: ["'Inter'", "'SF Pro Display'", "sans-serif"],
        display: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [],
}