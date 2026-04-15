/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: '#01060F',
        deep: '#030D1E',
        midnight: '#071428',
        twilight: '#0A2040',
        'glow-primary': '#00E8D5',
        'glow-bright': '#7DFFF5',
        'glow-dim': '#003D36',
        signal: '#2B7FFF',
        'signal-dim': '#0A2A5A',
        threat: '#FF4E1A',
        'threat-dim': '#3A0E05',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        headline: ['Barlow Condensed', 'sans-serif'],
        body: ['Instrument Sans', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '128': '32rem',
        '192': '48rem',
        '256': '64rem',
      },
    },
  },
  plugins: [],
}