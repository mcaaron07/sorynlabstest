/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brand: {
          500: '#7F5AF0',
          400: '#9E7BFF',
          300: '#C1A4FF',
        },
        midnight: '#0B0E1A',
        slate: '#10132A',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at top, rgba(127, 90, 240, 0.35), transparent 60%)',
        'gradient-hero': 'linear-gradient(135deg, rgba(17, 24, 39, 0.95), rgba(8, 47, 73, 0.8))',
      },
      boxShadow: {
        glow: '0 20px 45px rgba(127, 90, 240, 0.35)',
      },
    },
  },
  plugins: [],
};
