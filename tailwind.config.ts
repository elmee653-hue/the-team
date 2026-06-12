import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'purple-core': '#5B21B6',
        'purple-vivid': '#7C3AED',
        'purple-light': '#A78BFA',
        'amber-brand': '#F59E0B',
        'black-rich': '#0D0D0D',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
