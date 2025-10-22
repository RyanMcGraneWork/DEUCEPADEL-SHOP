import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand color palette - exact hex values
        brand: {
          lavender: '#e8d7ff',
          'lavender-light': '#f3ebff',
          'lavender-dark': '#d4b8ff',
          orange: '#ff9f1c',
          'orange-light': '#ffb347',
          'orange-dark': '#e68a00',
          mint: '#b8f2e6',
          'mint-light': '#d4f7ef',
          'mint-dark': '#9ee8d8',
          slate: '#435058',
          'slate-light': '#5a6a72',
          'slate-dark': '#2f3a40',
          pink: '#e0607e',
          'pink-light': '#ea7f96',
          'pink-dark': '#d14466',
        },
        // CSS variable mapping for runtime theming
        primary: 'var(--brand-primary)',
        secondary: 'var(--brand-secondary)',
        accent: 'var(--brand-accent)',
      },
      backgroundImage: {
        // Named gradients from brand colors
        'gradient-pink-teal': 'linear-gradient(135deg, #e8d7ff 0%, #b8f2e6 100%)',
        'gradient-warm': 'linear-gradient(135deg, #ff9f1c 0%, #e0607e 100%)',
        'gradient-neon': 'linear-gradient(135deg, #e0607e 0%, #ff9f1c 50%, #e0607e 100%)',
        'gradient-accent': 'linear-gradient(135deg, #435058 0%, #e8d7ff 100%)',
        'gradient-cool': 'linear-gradient(135deg, #b8f2e6 0%, #435058 100%)',
        'gradient-hero': 'linear-gradient(135deg, #e8d7ff 0%, #ff9f1c 50%, #b8f2e6 100%)',
      },
      boxShadow: {
        'neon-pink': '0 0 10px rgba(224, 96, 126, 0.5), 0 0 20px rgba(224, 96, 126, 0.3)',
        'neon-orange': '0 0 10px rgba(255, 159, 28, 0.5), 0 0 20px rgba(255, 159, 28, 0.3)',
        'neon-mint': '0 0 10px rgba(184, 242, 230, 0.5), 0 0 20px rgba(184, 242, 230, 0.3)',
        'glow-sm': '0 0 5px rgba(232, 215, 255, 0.5)',
        'glow-md': '0 0 10px rgba(232, 215, 255, 0.5)',
        'glow-lg': '0 0 20px rgba(232, 215, 255, 0.6)',
      },
      textShadow: {
        'neon': '0 0 10px currentColor, 0 0 20px currentColor',
        'glow': '0 0 5px currentColor',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    // Custom plugin for text shadow utilities
    function({ addUtilities }: any) {
      const newUtilities = {
        '.text-shadow-neon': {
          textShadow: '0 0 10px currentColor, 0 0 20px currentColor',
        },
        '.text-shadow-glow': {
          textShadow: '0 0 5px currentColor',
        },
        '.text-shadow-none': {
          textShadow: 'none',
        },
      };
      addUtilities(newUtilities);
    },
  ],
};

export default config;
