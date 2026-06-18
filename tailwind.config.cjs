/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 24px 80px rgba(15, 23, 42, 0.18)',
      },
      colors: {
        ink: {
          950: '#08111f',
        },
      },
      backgroundImage: {
        'halo-radial':
          'radial-gradient(circle at top left, rgba(45, 212, 191, 0.18), transparent 35%), radial-gradient(circle at top right, rgba(59, 130, 246, 0.18), transparent 32%), radial-gradient(circle at bottom, rgba(249, 115, 22, 0.12), transparent 28%)',
      },
    },
  },
  plugins: [],
};
