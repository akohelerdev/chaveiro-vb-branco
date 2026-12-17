export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#07142B', // Deep Royal Navy
          blue: '#1D4ED8', // Royal Blue
          orange: '#D4AF37', // Metallic Gold
          green: '#10B981', // Confirmation Green
          slate: '#0B1B3A', // Navy Slate
          silver: '#CBD5E1', // Brushed Silver
        }
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
