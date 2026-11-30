/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#030605',
          matte: '#070B0A',
          elevated: '#0B1110',
          emerald: '#10B981',
          gold: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        spotlight: {
          '0%': { opacity: '0', transform: 'translate(-50%, -20%) scale(0.85)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0%) scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.8s infinite linear',
        spotlight: 'spotlight 1.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
