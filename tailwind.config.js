/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2f8',
          100: '#d4dff0',
          600: '#2a5298',
          700: '#1e3a6e',
          800: '#162d5a',
          900: '#0e1e3d',
        },
        amber: {
          400: '#e0a830',
          500: '#c8902b',
          600: '#b07a20',
        },
        kraft: {
          50:  '#fdf8f0',
          100: '#f5edd8',
          200: '#ead5aa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
