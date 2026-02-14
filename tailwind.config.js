/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sacramento"', 'cursive'],
        body: ['"Poppins"', 'sans-serif'],
      },
      colors: {
        blush: '#f8c7d4',
        cherry: '#f4719a',
        rose: '#ff9ab6',
        cream: '#fff3f7',
      },
      boxShadow: {
        soft: '0 12px 30px rgba(244, 113, 154, 0.25)',
      },
    },
  },
  plugins: [],
}
