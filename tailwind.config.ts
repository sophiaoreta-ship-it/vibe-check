import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './styles/**/*.{css}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#2ECCF8',
          cyanLight: '#A4E1FF',
          cyanAlt: '#2ED9F8',
          blue1: '#149DF3',
          slate: '#437B98',
        },
      },
      boxShadow: {
        glow: 'inset 0 0 12px 0 #2ED9F8, inset 0 -24px 32px 0 rgba(0,38,61,0.25), inset 0 8px 24px 16px rgba(255,255,255,0.25)'
      },
      fontFamily: {
        sora: ['var(--font-sora)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config


