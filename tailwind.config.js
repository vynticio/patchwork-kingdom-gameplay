/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        display: ['"Playfair Display"', 'serif'],
        terminal: ['VT323', 'monospace'],
      },
      // Cinematic film/dossier shell — keyframes ported verbatim from the
      // design handoff prototype (Cinematic Screens v2). pkKen/pkGrain/pkFlick
      // also exist in src/index.css for the .pk-* helper classes; definitions
      // must stay identical in both places.
      keyframes: {
        pkKen: {
          '0%':   { transform: 'scale(1.06) translate(1.5%, 1%)' },
          '100%': { transform: 'scale(1.16) translate(-1.5%, -1.5%)' },
        },
        pkUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pkGrain: {
          '0%':   { transform: 'translate(0, 0)' },
          '20%':  { transform: 'translate(-6%, 4%)' },
          '40%':  { transform: 'translate(3%, -5%)' },
          '60%':  { transform: 'translate(-4%, 2%)' },
          '80%':  { transform: 'translate(5%, 3%)' },
          '100%': { transform: 'translate(0, 0)' },
        },
        pkFlick: {
          '0%, 100%': { opacity: '.85' },
          '45%':      { opacity: '.35' },
          '55%':      { opacity: '.9' },
        },
      },
      animation: {
        'pk-ken':   'pkKen 25s ease-in-out infinite alternate',
        'pk-up':    'pkUp 1.1s ease-out both',
        'pk-grain': 'pkGrain 1.2s steps(4) infinite',
        'pk-flick': 'pkFlick 2.4s ease-in-out .8s infinite',
      },
      colors: {
        film: {
          amber:     '#f0b23c',
          gold:      '#c9a45f',
          goldlight: '#e9cf96',
          border:    '#7a5a1f',
          body:      '#a89066',
          warm:      '#c7b48c',
          dim:       '#7c6746',
          head:      '#f7f0e2',
          paper:     '#e8dcc4',
          bg:        '#0b0805',
          felt:      '#15100a',
          string:    '#b5341f',
        },
        ink: {
          50:  '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#08182d',
        },
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
      },
    },
  },
  plugins: [],
};
