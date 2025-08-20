/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom palette for mental health app
        calm: {
          50: '#e6fffe',
          100: '#b3fffd',
          200: '#80fffc',
          300: '#4dfffb',
          400: '#1afffa',
          500: '#00e6e1',
          600: '#00b3ae',
          700: '#00807b',
          800: '#004d48',
          900: '#001a15',
        },
        warm: {
          50: '#fff0f0',
          100: '#ffd6d6',
          200: '#ffadad',
          300: '#ff8585',
          400: '#ff5c5c',
          500: '#ff3333',
          600: '#cc0000',
          700: '#990000',
          800: '#660000',
          900: '#330000',
        },
        joy: {
          50: '#fffef0',
          100: '#fffcd6',
          200: '#fff9ad',
          300: '#fff585',
          400: '#fff25c',
          500: '#ffee33',
          600: '#ccbe00',
          700: '#998f00',
          800: '#665f00',
          900: '#333000',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
