/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2D5A27", // Military green tone
        "secondary": "#1173d4",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "surface-dark": "#1c2a38",
      },
      fontFamily: {
        "display": ["Pretendard", "Public Sans", "Noto Sans KR", "sans-serif"],
        "sans": ["Pretendard", "Public Sans", "Noto Sans KR", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
