
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#121212',
          light: '#1e1e1e',
          lighter: '#2a2a2a'
        },
        cream: {
          DEFAULT: '#f5f0e8',
          muted: '#d1cbbd'
        },
        muted: '#a39b8b',
        accent: {
          DEFAULT: '#d4a373',
          hover: '#b5835a',
          light: '#faedcd',
          subtle: 'rgba(212, 163, 115, 0.15)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
