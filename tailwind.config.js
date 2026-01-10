/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './content/**/*.{md,json}'
  ],
  theme: {
    extend: {
      colors: {
        dt: {
          purple: {
            light: '#7A3FD1',
            DEFAULT: '#6B2FB8',
          },
          pink: {
            light: '#F06BCB',
            DEFAULT: '#E45AC7',
          },
          orange: {
            light: '#FFB86B',
            DEFAULT: '#FF9A3D',
          },
          lavender: '#F7F4FB',
        },
        neutral: {
          900: '#1A1A1A',
          700: '#444',
          500: '#888',
          100: '#F7F4FB',
        },
      },
      backgroundImage: {
        'dt-hero-gradient': 'linear-gradient(90deg, #6B2FB8 0%, #E45AC7 50%, #FF9A3D 100%)',
      },
    },
  },
  plugins: [],
};