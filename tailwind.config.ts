import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#FFF5F3',
          100: '#FFE8E3',
          200: '#FFD0C7',
          300: '#FFAE9E',
          400: '#FF8C7C',
          500: '#FF6F61',
          600: '#E85A4F',
          700: '#C4453D',
        },
        lavender: {
          50: '#F8F5FF',
          100: '#F0EAFF',
          200: '#DDD1FF',
          300: '#C4B1FF',
          400: '#A78BFA',
          500: '#8B6CF6',
          600: '#7C3AED',
        },
        cream: {
          50: '#FFFDF7',
          100: '#FFF9E6',
          200: '#FFF3CC',
        },
        warmgray: {
          50: '#FAF9F7',
          100: '#F5F3F0',
          200: '#E8E5E0',
          300: '#D4D0C8',
          400: '#A8A29E',
          500: '#78716C',
          600: '#57534E',
          700: '#44403C',
          800: '#3D3833',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        soft: '0 2px 15px -3px rgba(0,0,0,0.07), 0 10px 20px -2px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
};
export default config;
