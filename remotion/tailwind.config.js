/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'sans-serif'],
      },
      colors: {
        brand: {
          400: '#25D366', 
          500: '#00E676', 
          600: '#00c264',
        },
        dark: {
          950: '#0b141a',
          900: '#111b21', 
          800: '#202c33',
          700: '#2a3942',
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
        'glow': '0 0 20px rgba(0, 230, 118, 0.15)',
        'neon': '0 0 10px rgba(0, 230, 118, 0.5)',
        'sticker': '0 6px 0px rgba(0,0,0,0.3)',
      },
    }
  },
  plugins: [],
}
