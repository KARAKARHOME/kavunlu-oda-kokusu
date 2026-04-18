/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'melon-primary': '#FFB5A7',
        'melon-secondary': '#FCD5CE',
        'melon-accent': '#F8EDEB',
        'melon-dark': '#E8998D',
        'mint-fresh': '#E8F5E9',
        'cream': '#FFF8F5',
        'text-dark': '#2C2C2C',
        'text-gray': '#5A5A5A',
        'border-light': '#F0E6E0',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(2deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-2deg)' },
        }
      }
    },
  },
  plugins: [],
}

