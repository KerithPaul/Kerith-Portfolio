import type { Config } from 'tailwindcss';

// Only Tailwind's base reset (preflight) is used; all styling lives in app/globals.css.
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: {} },
  plugins: [],
};
export default config;
