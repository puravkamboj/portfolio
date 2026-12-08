/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#f2b544',
          light: '#f7cc73',
          dark: '#c98f24',
        },
        ember: '#ff7a4a',
        surface: {
          DEFAULT: '#111113',
          card: '#161618',
          border: '#26262a',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(242,181,68,0.35), 0 8px 30px rgba(0,0,0,0.35)',
        'glow-lg': '0 0 0 1px rgba(242,181,68,0.4), 0 20px 60px -10px rgba(242,181,68,0.25)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #f7cc73 0%, #f2b544 45%, #ff7a4a 100%)',
        'text-gradient': 'linear-gradient(90deg, #f7cc73, #f2b544 40%, #ff7a4a 80%, #f7cc73)',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'gradient-x': 'gradient-x 6s ease infinite',
        'spin-slow': 'spin-slow 10s linear infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
