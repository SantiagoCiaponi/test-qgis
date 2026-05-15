/** @type {import('tailwindcss').Config} */
module.exports = {
  // tailwind solo procesa los archivos listados en content para evitar css innecesario
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
