/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        harvest: {
          surface: '#F7FBF1',
          card: '#FFFFFF',
          tint: '#EDF4E6',
          tintStrong: '#E2ECDA',
          primary: '#00450D',
          primaryHover: '#0A5E1A',
          primarySoft: '#E3F0E5',
          secondary: '#904D00',
          secondaryHover: '#743D00',
          secondarySoft: '#FBF0E2',
          border: '#C0C9BB',
          ink: '#152216',
          muted: '#4A594C'
        }
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Noto Sans Devanagari"', 'sans-serif'],
        sans: ['"Noto Sans Devanagari"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        mono: ['"Spline Sans Mono"', '"Noto Sans Devanagari"', 'monospace']
      },
      boxShadow: {
        soft: '0 2px 10px rgba(0, 69, 13, 0.05)',
        elevated: '0 10px 30px rgba(0, 69, 13, 0.09)'
      }
    }
  },
  plugins: []
};
