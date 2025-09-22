/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'funnel': ['Funnel Display', 'sans-serif'],
        'manrope': ['Manrope', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'brand': {
          'primary': '#6e61f3',
          'light': '#f0effe',
          'gray': '#f5f7fa',
        },
        'task': {
          'blue': '#50b1e6',
          'cyan': '#55e2e7',
          'purple': '#4a56e4',
          'light-blue': '#9db7e6',
        }
      }
    },
  },
  plugins: [],
}
