/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        code: ['"Fira Code"', 'monospace'],
      },
      colors: {
        dark: {
          950: '#050510',
          900: '#0d0d1f',
          800: '#12122a',
        },
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(16,185,129,0.4)' },
          '50%': { boxShadow: '0 0 0 6px rgba(16,185,129,0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scrollWheel: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(12px)', opacity: '0' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        glitch: {
          '0%':   { clipPath: 'polygon(0 10%, 100% 10%, 100% 40%, 0 40%)', transform: 'translate(-3px)' },
          '25%':  { clipPath: 'polygon(0 60%, 100% 60%, 100% 80%, 0 80%)', transform: 'translate(3px)' },
          '50%':  { clipPath: 'polygon(0 20%, 100% 20%, 100% 55%, 0 55%)', transform: 'translate(-2px)' },
          '75%':  { clipPath: 'polygon(0 70%, 100% 70%, 100% 90%, 0 90%)', transform: 'translate(2px)' },
          '100%': { clipPath: 'none', transform: 'translate(0)' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 4s ease-in-out 1.3s infinite',
        'float-slower': 'float 4s ease-in-out 2.6s infinite',
        'scroll-wheel': 'scrollWheel 2s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'glitch': 'glitch 0.3s linear',
      },
    },
  },
  plugins: [],
}
