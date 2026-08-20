import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F5F4EF',
          light: '#FAFA9F',
          dark: '#EBE9E1',
        },
        ink: {
          DEFAULT: '#18252D',
          light: '#23323C',
          dark: '#0E171E',
        },
        'muted-charcoal': {
          DEFAULT: '#5F6668',
          light: '#7B8285',
          dark: '#454C4E',
        },
        'border-subtle': {
          DEFAULT: '#D9DDD9',
          dark: '#BCC2BC',
        },
        'dark-slate': {
          DEFAULT: '#30363A',
          light: '#3F464B',
          dark: '#212528',
        },
        'accent-cyan': {
          DEFAULT: '#B69A72',
          hover: '#A28660',
          subtle: 'rgba(182, 154, 114, 0.15)',
        },
        'accent-champagne': {
          DEFAULT: '#B69A72',
          hover: '#A28660',
          subtle: 'rgba(182, 154, 114, 0.15)',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      maxWidth: {
        'container': '1360px',
      },
      aspectRatio: {
        'hero': '21 / 9',
        'landscape': '16 / 10',
        'gallery': '4 / 3',
        'portrait': '3 / 4',
      },
    },
  },
  plugins: [],
};

export default config;
