/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      // i can create a custom color in here
      colors: {
        'custom-color': '#ab30d0ff',
        'custom-color-dark': '#5b1d6ecc',
      },
    },
  },
  plugins: [],
}

