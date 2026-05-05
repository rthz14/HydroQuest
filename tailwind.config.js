/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        water: {
          50: '#eff9ff',
          100: '#def2ff',
          200: '#b7e8ff',
          300: '#77d8ff',
          400: '#2ec4f9',
          500: '#06aaea',
          600: '#0086c8',
          700: '#016ba2',
          800: '#065b85',
          900: '#0b4c6e',
        }
      },
      animation: {
        'wave': 'wave 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'fill-up': 'fillUp 1s ease-out forwards',
        'sparkle': 'sparkle 1s ease-in-out',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(5deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(6, 170, 234, 0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(6, 170, 234, 0.8)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fillUp: {
          '0%': { height: '0%' },
          '100%': { height: 'var(--fill-height)' },
        },
        sparkle: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1.5) rotate(180deg)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
