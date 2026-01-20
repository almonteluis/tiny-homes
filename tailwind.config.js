/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B57A4',
        success: '#1FA65A',
        warning: '#FFB020',
        danger: '#E4572E',
        background: '#F6F7F9',
        'grid-minor': '#E2E6EA',
        'grid-major': '#C5D0D6',
        'text-primary': '#2D2D2D',
        panel: '#FFFFFF',
        // Room fill palette
        room: {
          lavender: '#E8E0F0',
          teal: '#B2D8D8',
          sand: '#E8DCC8',
          green: '#C8E6C9',
          coral: '#FFCCBC',
          blue: '#BBDEFB',
          beige: '#F5F5DC',
          gray: '#E0E0E0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'confetti': 'confetti 1.5s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
