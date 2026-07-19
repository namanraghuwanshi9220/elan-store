/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        elan: {
          noir: 'var(--elan-noir)',
          charcoal: 'var(--elan-charcoal)',
          alabaster: 'var(--elan-alabaster)',
          sand: 'var(--elan-sand)',
          gold: 'var(--elan-gold)',
          white: 'var(--elan-white)',
          muted: 'var(--elan-muted)',
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        sm: 'var(--elan-shadow-sm)',
        md: 'var(--elan-shadow-md)',
        lg: 'var(--elan-shadow-lg)',
        glass: 'var(--elan-shadow-glass)',
      },
      transitionTimingFunction: {
        smooth: 'var(--transition-smooth)',
        micro: 'var(--transition-micro)',
      }
    },
  },
  plugins: [],
}