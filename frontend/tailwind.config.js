/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF385C',
        dark: '#222222',
        gray: '#717171',
      },
      borderRadius: {
        'xl': '12px',
      }
    },
  },
  plugins: [],
};

export default config;