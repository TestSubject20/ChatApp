/** @type {import('tailwindcss').Config} */
module.exports = {
  // Use a very broad path to make sure it finds your files
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Temporarily remove the custom COLORS/SPACING until we verify the UI works
      colors: {
        primary: '#3b82f6', 
      }
    },
  },
  plugins: [],
}