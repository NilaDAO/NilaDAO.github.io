/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        green:      '#D4CF5A',
        green_dark: '#d4a634ff',
        red:        '#E69283',
        grey:       '#979797',
        black:      '#0A0A0A',
        darkgrey:   '#121212',
      },
      boxShadow: {
        bottom: '0 12px 10px 0px rgba(0,0,0,0.15), 0 5px 12px 2px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};

