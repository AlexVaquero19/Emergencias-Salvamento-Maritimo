module.exports = {
  content: ['./src/**/*.{astro,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 25px 60px rgba(15, 23, 42, 0.16)',
      },
      colors: {
        brand: {
          500: '#0f172a',
          600: '#0e1634',
        },
      },
    },
  },
  plugins: [],
};
