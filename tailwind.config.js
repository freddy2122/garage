/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'joyce-blue': '#1e3a8a',
        'joyce-orange': '#f97316',
        'joyce-blue-light': '#3b82f6',
      },
      fontFamily: {
        'sans': ['Titillium Web', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
