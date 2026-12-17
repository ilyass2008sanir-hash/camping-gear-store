export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          50: "#f8f4f0",
          100: "#f0e9e0",
          200: "#e3d5c7",
          300: "#d5bcaa",
          400: "#b99e89",
          500: "#9a826c",
          600: "#7c6a55",
          700: "#625244",
          800: "#4c4137",
          900: "#3a3128",
        },
        forest: {
          50: "#f4f9f4",
          100: "#e6f0e6",
          200: "#cce0cc",
          300: "#b3d1b3",
          400: "#99c199",
          500: "#80b280",
          600: "#66a366",
          700: "#4d944d",
          800: "#337533",
          900: "#1a561a",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      spacing: {
        "13": "3.25rem",
        "15": "3.75rem",
        "18": "4.5rem",
        "22": "5.5rem",
      },
      borderRadius: {
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
}