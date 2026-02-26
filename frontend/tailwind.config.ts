import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: '#0b1220',
        panel: '#111a2d',
        primary: '#16a34a',
        danger: '#ef4444',
        warning: '#f59e0b',
        safe: '#22c55e',
      },
    },
  },
  plugins: [],
};

export default config;
