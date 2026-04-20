import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'gold-light': '#E8C96A',
        'gold-dark': '#A07828',
        dark: {
          DEFAULT: '#111111',
          2: '#1a1a1a',
          3: '#242424',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        heading: ['Oswald', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'fade-up':   'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in':   'fadeIn 0.4s ease both',
        'marquee':   'marquee 24s linear infinite',
        'toast-in':  'toastIn 0.35s cubic-bezier(0.22,1,0.36,1) both',
        'toast-out': 'toastOut 0.28s ease both',
        'overlay':   'overlayIn 0.25s ease both',
        'drawer':    'drawerIn 0.35s cubic-bezier(0.4,0,0.2,1) both',
      },
      keyframes: {
        fadeUp:    { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        marquee:   { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        toastIn:   { from: { transform: 'translateX(110%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        toastOut:  { from: { transform: 'translateX(0)', opacity: '1' }, to: { transform: 'translateX(110%)', opacity: '0' } },
        overlayIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        drawerIn:  { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/forms'),
  ],
}
export default config
