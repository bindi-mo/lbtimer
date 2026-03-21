/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
    "./src/**/*.css",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'Michroma': ['Michroma', 'monospace'],
        'Outfit': ['Outfit', 'sans-serif'],
        'Spline Sans Mono': ['Spline Sans Mono', 'monospace'],
      },
      colors: {
        'cyber-grape': {
          50: '#F6F5F8',
          100: '#CAC3D4',
          200: '#9E92B0',
          300: '#71608D',
          400: '#4A356A',
          500: '#412E5D',
          600: '#372850',
          700: '#2E2142',
          800: '#251A35',
          900: '#1B1427',
          950: '#120D1A',
        },

        'color': 'hsl(var(--color) / <alpha-value>)',
        'color-invert': 'hsl(var(--color-invert) / <alpha-value>)',

        'primary': 'hsl(var(--primary-color) / <alpha-value>)',
        'primary-invert': 'hsl(var(--primary-invert) / <alpha-value>)',
        'primary-hover': 'hsl(var(--primary-hover) / <alpha-value>)',
        'primary-light': 'hsl(var(--primary-light) / <alpha-value>)',
        'link': 'hsl(var(--link-color) / <alpha-value>)',
        'link-invert': 'hsl(var(--link-invert) / <alpha-value>)',
        'link-hover': 'hsl(var(--link-hover) / <alpha-value>)',
        'link-light': 'hsl(var(--link-light) / <alpha-value>)',
        'success': 'hsl(var(--success-color) / <alpha-value>)',
        'success-invert': 'hsl(var(--success-invert) / <alpha-value>)',
        'success-hover': 'hsl(var(--success-hover) / <alpha-value>)',
        'success-light': 'hsl(var(--success-light) / <alpha-value>)',
        'warning': 'hsl(var(--warning-color) / <alpha-value>)',
        'warning-invert': 'hsl(var(--warning-invert) / <alpha-value>)',
        'warning-hover': 'hsl(var(--warning-hover) / <alpha-value>)',
        'warning-light': 'hsl(var(--warning-light) / <alpha-value>)',
        'danger': 'hsl(var(--danger-color) / <alpha-value>)',
        'danger-invert': 'hsl(var(--danger-invert) / <alpha-value>)',
        'danger-hover': 'hsl(var(--danger-hover) / <alpha-value>)',
        'danger-light': 'hsl(var(--danger-light) / <alpha-value>)',
      },
    },
  },
  plugins: [],
}
