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
        forest: {
          950: '#041812',
          900: '#07261C',
          800: '#0B3528',
          700: '#134A38',
          600: '#1C624A',
        },
        aquatic: {
          950: '#041F1A',
          900: '#083226',
          800: '#0E4B3E',
          700: '#1A6B58',
          600: '#268771',
        },
        lime: {
          300: '#BDF272',
          400: '#A4E84E',
          500: '#83CC2A',
          600: '#6EB31E',
          700: '#558E15',
        },
        cream: {
          50: '#F7F3EA',
          100: '#EFE9DA',
          200: '#E4DCC8',
        },
        ivory: {
          50: '#FDFBF7',
          100: '#F7F3EA',
          200: '#EAE3D2',
        },
        ink: {
          900: '#0D261C',
          700: '#3D5449',
          500: '#5E756A',
        },
      },
      fontFamily: {
        serif: ['var(--font-saira-condensed)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-saira-condensed)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-saira-condensed)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        underwater: 'radial-gradient(circle at 75% 35%, #124E3C 0%, #07261C 52%, #041812 100%)',
      },
    },
  },
  plugins: [],
}

export default config
