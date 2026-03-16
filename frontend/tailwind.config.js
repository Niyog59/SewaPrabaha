/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // ─── Brand Colors ──────────────────────────────────
      colors: {
        primary: {
          DEFAULT: '#008080',    // Muted Teal
          50: '#E6F5F5',
          100: '#B3E0E0',
          200: '#80CCCC',
          300: '#4DB8B8',
          400: '#26A6A6',
          500: '#008080',         // Base
          600: '#006B6B',
          700: '#005656',
          800: '#004040',
          900: '#002B2B',
        },
        accent: {
          DEFAULT: '#FFC857',    // Soft Gold
          50: '#FFF8E7',
          100: '#FFECBF',
          200: '#FFE097',
          300: '#FFD46F',
          400: '#FFC857',         // Base
          500: '#E6B44E',
          600: '#CC9F45',
          700: '#B38B3C',
          800: '#997633',
          900: '#80622A',
        },
        background: '#FAFAFA',   // Light Grey
        surface: '#FFFFFF',
        text: {
          DEFAULT: '#1A1A2E',    // Dark Navy
          light: '#6B7280',
          muted: '#9CA3AF',
        },

        // Category tint colors
        pundit: '#FF8C42',
        fitness: '#27AE60',
        astrology: '#4A3F8F',
        tutor: '#3498DB',
      },

      // ─── Typography ────────────────────────────────────
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      // ─── Spacing / Layout ──────────────────────────────
      maxWidth: {
        'content': '1280px',
      },

      // ─── Shadows ───────────────────────────────────────
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
        'nav': '0 1px 3px rgba(0, 0, 0, 0.05)',
      },

      // ─── Animations ────────────────────────────────────
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
    },
  },
  plugins: [],
};
