/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#12126B",
          purple: "#6B4EFF",
          light: "#EEF2FF",
          background: "#F4F5FF",
          primary: "#1E1E4B",
          secondary: "#6B7280",
          success: "#22C55E",
          warning: "#F59E0B",
          error: "#EF4444",
          info: "#3B82F6",
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'page-title': ['28px', { fontWeight: '700' }],
        'section-header': ['18px', { fontWeight: '600' }],
        'body': ['14px', { fontWeight: '400' }],
        'caption': ['12px', { fontWeight: '400' }],
      },
      borderRadius: {
        'card': '16px',
        '2xl': '16px',
      }
    },
  },
  plugins: [],
}
