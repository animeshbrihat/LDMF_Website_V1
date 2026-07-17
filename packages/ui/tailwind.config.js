/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: { DEFAULT: '#690A10', 50: '#FDE8E9', 100: '#FAC5C7', 200: '#F58B8F', 300: '#EF5257', 400: '#E01920', 500: '#690A10', 600: '#5A080E', 700: '#47060B', 800: '#350408', 900: '#220305' },
        gold: { DEFAULT: '#C7A046', 50: '#FDF8EC', 100: '#F9EDD0', 200: '#F2D99F', 300: '#ECC56E', 400: '#E5B13D', 500: '#C7A046', 600: '#A8853A', 700: '#866A2E', 800: '#634F22', 900: '#413416' },
        cream: { DEFAULT: '#FAF6F1', 50: '#FDFCFA', 100: '#FAF6F1', 200: '#F3EAD9', 300: '#ECDFC1', 400: '#E5D3A9', 500: '#DEC891' },
        ink: { DEFAULT: '#1A1A1A', 50: '#F5F5F5', 100: '#E0E0E0', 200: '#BDBDBD', 300: '#9E9E9E', 400: '#757575', 500: '#616161', 600: '#424242', 700: '#2C2C2C', 800: '#1A1A1A', 900: '#0D0D0D' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
      },
      boxShadow: { card: '0 2px 8px 0 rgba(26,26,26,0.08)', 'card-hover': '0 8px 24px 0 rgba(26,26,26,0.12)' },
    },
  },
  plugins: [],
}
