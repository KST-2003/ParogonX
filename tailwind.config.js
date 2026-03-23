/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        gold: { 400:'#FFD040', 500:'#F5A623', 600:'#C47800' }
      },
      keyframes: {
        spin: { '0%':{transform:'rotate(0deg)'}, '100%':{transform:'rotate(360deg)'} }
      },
      animation: {
        spin: 'spin .6s linear infinite'
      }
    }
  },
  plugins: [],
}
