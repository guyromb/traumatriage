import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8FA68E',
        secondary: '#C4A484',
      },
      borderRadius: {
        custom: '20px',
      },
    },
  },
  
  plugins: [],
}
export default config
