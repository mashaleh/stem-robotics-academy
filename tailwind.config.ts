import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep':      '#06122E',
        'bg-primary':   '#0A1C42',
        'bg-secondary': '#0E2657',
        /* "orange-*" utility classes are repurposed as the primary ELECTRIC CYAN
           so the whole site reskins to the blue-tech theme in one place. */
        orange: {
          400: '#5DE2FF',
          500: '#00D4FF',
          600: '#00A8E0',
        },
        /* "purple-*" utility classes are repurposed as ELECTRIC BLUE. */
        purple: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        cyan: {
          400: '#5DE2FF',
          500: '#00D4FF',
          600: '#00A8E0',
          electric: '#00D4FF',
        },
        blue: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        pink: {
          400: '#FF7AAE',
          500: '#FF4D8D',
          600: '#E63972',
        },
        amber: {
          400: '#FFB84D',
          500: '#FF9A3D',
        },
      },
      fontFamily: {
        display: ['var(--font-clash-display)', 'sans-serif'],
        body:    ['var(--font-bricolage)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-cta':    'linear-gradient(135deg, #00D4FF, #2E7CF6, #6366F1)',
        'gradient-hero':   'linear-gradient(120deg, #5DE2FF, #00D4FF, #2E7CF6)',
        'gradient-energy': 'linear-gradient(120deg, #00D4FF 0%, #5DE2FF 45%, #FF9A3D 100%)',
        'gradient-tech':   'linear-gradient(135deg, #5DE2FF, #2E7CF6)',
        'gradient-warm':   'linear-gradient(135deg, #FF9A3D, #FF6B6B)',
      },
      animation: {
        'float-slow':   'float 12s ease-in-out infinite',
        'float-medium': 'float 8s ease-in-out infinite',
        'float-fast':   'float 10s ease-in-out infinite 2s',
        'pulse-glow':   'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%':      { transform: 'translateY(-24px) translateX(12px)' },
          '66%':      { transform: 'translateY(12px) translateX(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
