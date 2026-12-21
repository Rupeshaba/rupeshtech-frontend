import type { Config } from 'tailwindcss';

const rgbVar = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const sc = (name: string) => ({
  50: rgbVar(`${name}-50`),
  100: rgbVar(`${name}-100`),
  200: rgbVar(`${name}-200`),
  300: rgbVar(`${name}-300`),
  400: rgbVar(`${name}-400`),
  500: rgbVar(`${name}-500`),
  600: rgbVar(`${name}-600`),
  700: rgbVar(`${name}-700`),
  800: rgbVar(`${name}-800`),
  900: rgbVar(`${name}-900`),
});

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: { '2xl': '1240px' },
    },
    extend: {
      colors: {
        bg: rgbVar('bg'),
        'bg-soft': rgbVar('bg-soft'),
        surface: rgbVar('surface'),
        'surface-2': rgbVar('surface-2'),
        border: rgbVar('border'),
        'border-strong': rgbVar('border-strong'),
        text: rgbVar('text'),
        'text-soft': rgbVar('text-soft'),
        muted: rgbVar('muted'),
        navy: rgbVar('navy'),
        primary: sc('primary'),
        brand: { ...sc('primary'), 950: rgbVar('primary-900') },
        accent: sc('accent'),
        gold: sc('gold'),
        success: sc('success'),
        danger: sc('danger'),
        warning: sc('warning'),
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.25rem, 5vw, 2.75rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(1.875rem, 4vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.5rem, 3vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'h1': ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'h2': ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'h3': ['1.25rem', { lineHeight: '1.35' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.7' }],
        'body': ['0.9375rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'meta': ['0.8125rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,29,58,0.03), 0 1px 3px rgba(16,29,58,0.05)',
        'card-hover': '0 10px 24px rgba(16,29,58,0.08), 0 3px 8px rgba(16,29,58,0.04)',
        'card-strong': '0 16px 40px rgba(16,29,58,0.12), 0 6px 14px rgba(16,29,58,0.06)',
        focus: '0 0 0 3px rgb(var(--color-primary-100))',
        'card-blue': '0 14px 34px rgba(18, 55, 168, 0.16), 0 4px 10px rgba(18, 55, 168, 0.08)',
      },
      borderRadius: {
        'btn': '0.75rem',
        'card': '1rem',
        'card-lg': '1.25rem',
        'pill': '9999px',
      },
      transitionDuration: {
        'fast': '120ms',
        'normal': '200ms',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out both',
        'slide-up': 'slide-up 0.4s ease-out both',
        'slide-in-right': 'slide-in-right 0.25s ease-out both',
        shimmer: 'shimmer 1.4s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
