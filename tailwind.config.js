import { dataColor } from './src/constants/dataColor.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: dataColor,
    },
  },
  plugins: [],
}

