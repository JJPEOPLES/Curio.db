/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'curious-blue': '#3B82F6',
        'curious-purple': '#8B5CF6',
        'curious-pink': '#EC4899',
        'shower-gray': '#6B7280',
      },
      fontFamily: {
        'curious': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}