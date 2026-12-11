/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', ':not(.light-mode)'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#09090b',
        alabaster: '#faf8f5',
        amber: {
          sunset: '#f59e0b',
          deep: '#d97706',
        },
      },
    },
  },
  plugins: [],
};
