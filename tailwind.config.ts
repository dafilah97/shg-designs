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
        // Purple taken from the SHG Designs logo (wordmark = 800).
        brand: {
          50:  '#F5F1FC',
          100: '#E8DFF8',
          200: '#D3C3F1',
          300: '#B79EE6',
          400: '#A283E0',
          500: '#8C66D6',
          600: '#6435B8',
          700: '#4C2296',
          800: '#36116F',
          900: '#280B54',
          950: '#1A0738',
        },
        charcoal: {
          50:  '#F5F4F6',
          100: '#E7E5EA',
          200: '#D1CED6',
          300: '#B4B0BB',
          400: '#918C9A',
          500: '#77717F',
          600: '#544E5D',
          700: '#443F4C',
          800: '#26222C',
          900: '#19161E',
          950: '#0F0D12',
        },
        cream: {
          50:  '#FDFBF7',
          100: '#FAF7F2',
          200: '#F5EFE7',
          300: '#EDE4D6',
          400: '#E2D5C0',
        },
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
