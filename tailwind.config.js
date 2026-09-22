/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141219',       // primary background
        surface: '#1C1922',   // secondary surface (cards, panels)
        line: '#2C2833',      // hairline borders
        bone: '#F3F0EA',      // primary text
        mist: '#9A94A6',      // secondary text
        brass: '#D3A354',     // the one accent
        'brass-dim': '#8A6E3B',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1180px',
      },
      keyframes: {
        drawline: {
          '0%': { strokeDashoffset: '1' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
