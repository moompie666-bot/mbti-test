/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#E8EEF5',
          100: '#C5D4E8',
          200: '#9FB8D9',
          300: '#7A9DCA',
          400: '#5E88BF',
          500: '#2D5A8E',
          600: '#1E3A5F',
          700: '#162D4A',
          800: '#0F1B2D',
          900: '#080E18',
        },
        accent: {
          light: '#F0D78C',
          DEFAULT: '#D4A84B',
          dark: '#B8923A',
        },
        dim: {
          ei: '#4299E1',
          sn: '#48BB78',
          tf: '#ED8936',
          jp: '#9F7AEA',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(45, 90, 142, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(45, 90, 142, 0.4)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
