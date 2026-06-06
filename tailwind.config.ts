import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#001D39',
        'sky-blue': '#7BBDE8',
        'deep-blue': '#0A4174',
        cream: '#fafaf5',
        'cream-dark': '#eeeee9',
        'cream-mid': '#f4f4ef',
        muted: '#74777e',
        'muted-light': '#c4c6ce',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-montserrat)', 'sans-serif'],
      },
      spacing: {
        'edge': '48px',
        'bento': '20px',
      },
      boxShadow: {
        bento: '0 30px 60px rgba(0,29,57,0.05)',
        'bento-hover': '0 40px 70px rgba(0,29,57,0.08)',
        card: '0 25px 40px rgba(0,29,57,0.12)',
        nav: '0 8px 32px rgba(0,29,57,0.06)',
      },
    },
  },
  plugins: [],
}
export default config
