/** @type {import('tailwindcss').Config} */


module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      color: {
        success: '#1c4ed8',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms')
  ],
}

