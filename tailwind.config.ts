import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { plumdeep: '#721D6D' },
      boxShadow: { soft: '0 6px 24px rgba(0,0,0,0.06)' }
    },
  },
  plugins: [],
} satisfies Config
