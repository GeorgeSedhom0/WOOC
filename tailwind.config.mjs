/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "wooc-blue": {
          DEFAULT: "#0066cc",
          light: "#1a88e6", // Lighter blue with better contrast
          dark: "#004080",
          50: "#e6f1fc",
          100: "#c5e0f9",
          200: "#94c4f3",
          300: "#63a7ed",
          400: "#3289e6",
          500: "#0066cc",
          600: "#0052a3",
          700: "#003d7a",
          800: "#002952",
          900: "#001429",
        },
        "wooc-blue-light": "#1a88e6",
        "wooc-blue-dark": "#004080",
        "wooc-green": {
          DEFAULT: "#00aa66",
          light: "#00cc7a", // Standard light green
          dark: "#008050", // Slightly lighter dark green for better contrast
          50: "#e6fff4",
          100: "#b3ffe0",
          200: "#80ffc9",
          300: "#4dffa8",
          400: "#1aff8c",
          500: "#00e673",
          600: "#00cc7a",
          700: "#00aa66",
          800: "#008050",
          900: "#005533",
        },
        "wooc-green-light": "#00cc7a",
        "wooc-green-dark": "#008050",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out infinite 0.5s",
        "ping-slow": "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite",
        "ping-slower": "ping 4s cubic-bezier(0, 0, 0.2, 1) infinite 1s",
        conveyor: "conveyor 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        conveyor: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
