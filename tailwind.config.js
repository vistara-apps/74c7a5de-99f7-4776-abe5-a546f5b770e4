/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240 20% 15%)',
        accent: 'hsl(40 95% 55%)',
        primary: 'hsl(250 70% 60%)',
        surface: 'hsl(240 20% 20%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      fontSize: {
        'display': ['2.25rem', { fontWeight: '700' }],
        'heading': ['1.5rem', { fontWeight: '600' }],
        'body': ['1rem', { fontWeight: '400' }],
        'caption': ['0.875rem', { fontWeight: '400' }],
      },
      boxShadow: {
        'card': '0 4px 16px hsla(30, 50%, 50%, 0.16)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.22,1,0.36,1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      },
    },
  },
  plugins: [],
};
