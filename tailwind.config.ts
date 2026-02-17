import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0f0f12',
        charcoal: '#1a1b1f',
        gold: '#d4af37',
        mutedGold: '#a98d2f'
      }
    }
  },
  plugins: []
};

export default config;
