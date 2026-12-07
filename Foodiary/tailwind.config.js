/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'media', // Use system preference for dark mode
  theme: {
    extend: {
      fontFamily: {
        sketch: ['"Nanum Pen Script"', 'cursive'],
        sans: ['"Nanum Pen Script"', 'cursive', 'system-ui', 'sans-serif'], // Override default sans to force sketch font
      },
      colors: {
        paper: {
          50: '#fdfbf7', // Light Paper Background
          100: '#f7f3e8',
          200: '#efe6d0',
          300: '#e0cea8',
          400: '#d0b380',
          500: '#bf9b5e',
          600: '#a37f48',
          700: '#85663b',
          800: '#6b5233',
          900: '#58442c',
        },
        pencil: {
          DEFAULT: '#2d2d2d', // Graphite
          light: '#5a5a5a',
          lighter: '#888888',
        },
        blackboard: {
          DEFAULT: '#2b2b2b', // Dark Slate/Greenish Black
          light: '#3d3d3d',
        },
        chalk: {
          DEFAULT: '#e0e0e0', // Off-white chalk
          dim: '#a0a0a0',
        },
        highlight: {
          orange: '#ffb347', // Colored Pencil Orange
          blue: '#a8d8ea',   // Colored Pencil Blue
          red: '#ff6b6b',    // Colored Pencil Red
        }
      },
      boxShadow: {
        sketch: '2px 2px 0px 0px #2d2d2d',
        'sketch-hover': '4px 4px 0px 0px #2d2d2d',
        'sketch-active': '0px 0px 0px 0px #2d2d2d',
        'sketch-white': '2px 2px 0px 0px #e0e0e0', // For dark mode
      },
      backgroundImage: {
        'paper-pattern': "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}