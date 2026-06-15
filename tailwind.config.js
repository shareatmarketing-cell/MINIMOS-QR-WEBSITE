/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        righteous: ['Righteous', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(22px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        floatPack: {
          '0%,100%': { transform: 'translateY(0) rotate(-1.5deg)' },
          '50%':      { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        glowPulse: {
          '0%,100%': { opacity: '1', transform: 'translate(-50%,-50%) scale(1)' },
          '50%':      { opacity: '0.5', transform: 'translate(-50%,-50%) scale(1.2)' },
        },
        orbPulse: {
          '0%,100%': { transform: 'scale(1)', opacity: '1' },
          '50%':      { transform: 'scale(1.15)', opacity: '0.6' },
        },
        revealUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease both',
        'fade-up-1':  'fadeUp 0.6s ease both 0.1s',
        'fade-up-2':  'fadeUp 0.6s ease both 0.2s',
        'fade-up-3':  'fadeUp 0.6s ease both 0.3s',
        'fade-up-4':  'fadeUp 0.6s ease both 0.4s',
        'fade-up-5':  'fadeUp 0.6s ease both 0.5s',
        'float-pack': 'floatPack 3.5s ease-in-out infinite',
        'glow-pulse': 'glowPulse 6s ease-in-out infinite',
        'orb-pulse':  'orbPulse 5s ease-in-out infinite',
        'orb-pulse-delay': 'orbPulse 5s ease-in-out infinite 2.5s',
        'reveal-up':  'revealUp 0.6s ease both',
      },
    },
  },
  plugins: [],
}
