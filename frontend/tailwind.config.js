/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-sky-50', 'bg-sky-100', 'bg-sky-600',
    'text-sky-600', 'text-sky-700',
    'bg-green-50', 'bg-green-100', 'bg-green-600',
    'text-green-600', 'text-green-700',
    'bg-amber-50', 'bg-amber-100', 'bg-amber-600',
    'text-amber-600', 'text-amber-700',
    'bg-purple-50', 'bg-purple-100', 'bg-purple-600',
    'text-purple-600', 'text-purple-700',
    'bg-red-50', 'bg-red-100', 'bg-red-600',
    'text-red-600', 'text-red-700',
  ],
}
