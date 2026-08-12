import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand red — primary brand (#C4301C from the live theme)
        brand: {
          DEFAULT: '#C4301C',
          50: '#FCF2F0',
          100: '#F9E0DC',
          200: '#F5C6BF',
          300: '#E99589',
          400: '#DE6958',
          500: '#D14A35',
          600: '#C4301C',
          700: '#A52716',
          800: '#861F12',
          900: '#67180E',
          950: '#3D0D06',
        },
        // Buttons / links — the live theme uses black fills on white
        trust: {
          DEFAULT: '#000000',
          50: '#FAFAFA',
          100: '#F0F0F0',
          200: '#E5E5E5',
          300: '#CFCFCF',
          400: '#999999',
          500: '#666666',
          600: '#262626',
          700: '#1A1A1A',
          800: '#0D0D0D',
          900: '#000000',
        },
        // Accent — sale / discount (same brand red family)
        accent: {
          DEFAULT: '#C4301C',
          50: '#FCF2F0',
          100: '#F9E0DC',
          500: '#D14A35',
          600: '#C4301C',
          700: '#A52716',
        },
        // Free-shipping progress bar green
        progress: '#0D8756',
        // Theme-aware tokens (driven by CSS variables in globals.css).
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
          mute: 'rgb(var(--ink-mute) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          soft: 'rgb(var(--surface-soft) / <alpha-value>)',
          sunken: 'rgb(var(--surface-sunken) / <alpha-value>)',
        },
        page: 'rgb(var(--page) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        // Poppins first so Latin text/numerals inside Arabic copy render in
        // Poppins; Arabic falls back to IBM Plex Sans Arabic.
        sans: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        // Live theme is flat + bordered: no drop shadow at rest, a 1px border
        // does the work; hover gets only a very subtle lift.
        card: 'none',
        cardHover: '0 4px 16px -6px rgb(0 0 0 / 0.08)',
        soft: '0 8px 30px -12px rgb(0 0 0 / 0.12)',
        focus: '0 0 0 3px rgb(196 48 28 / 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      keyframes: {
        skeleton: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        skeleton: 'skeleton 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
