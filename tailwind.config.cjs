/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'site-bg': '#0b0f14',
        'site-card': '#111821',
        'site-border': '#1f2a38',
        'site-text': '#f0f4f8',
        'site-muted': '#9fb0c3',
        'site-accent': '#38bdf8'
      }
    }
  },
  plugins: []
};
