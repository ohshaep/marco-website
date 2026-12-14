/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography';

export default {
  content: [
    './app/**/*.{js,ts,vue}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-brand)'
      }
    }
  },
  plugins: [typography]
};
