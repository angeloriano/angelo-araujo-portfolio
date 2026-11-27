/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#0B0D12',
          surface: '#12161F',
          elevated: '#181D29',
          border: 'rgba(244, 242, 237, 0.1)',
        },
        ink: {
          primary: '#F4F2ED',
          secondary: '#A1A7B4',
          muted: '#6B7280',
        },
        amber: {
          accent: '#F59E0B',
          warm: '#E8922D',
          glow: '#FBBF24',
        },
        tech: {
          blue: '#38BDF8',
          deep: '#2563EB',
        },
      },
      fontFamily: {
        display: ['"Urbanist"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'amber-soft': '0 0 40px -12px rgba(245, 158, 11, 0.35)',
        'studio-card': '0 24px 60px -15px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
