module.exports = {
  purge: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        primary: '#3182ce', // Customize this color as per your theme
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
