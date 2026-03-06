import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        portal: {
          bg: '#f3f6fb',
          card: '#ffffff',
          primary: '#0f4c81',
          accent: '#1b6ca8',
          text: '#15314b'
        }
      },
      boxShadow: {
        card: '0 12px 30px rgba(17, 63, 103, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
