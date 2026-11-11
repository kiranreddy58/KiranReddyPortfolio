/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        charcoal: '#101116',
        navy: {
          900: '#0b0f19',
          800: '#111827',
          700: '#1b2438',
        },
        accent: {
          blue: '#647FA8',
          'blue-bright': '#7ea1d4',
          silver: '#A8ABB5',
          gold: '#c5a880',
        },
        surface: {
          DEFAULT: 'rgba(16, 17, 22, 0.75)',
          light: 'rgba(27, 36, 56, 0.45)',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(100, 127, 168, 0.35)',
        }
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Space Grotesk"', '"Syne"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-subtle': '0 0 25px -5px rgba(100, 127, 168, 0.15)',
        'glow-cap': '0 0 35px -2px rgba(100, 127, 168, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-gentle': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
