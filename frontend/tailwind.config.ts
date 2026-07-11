/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"SF Pro Display"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"SF Pro Display"', '"Inter"', '-apple-system', 'sans-serif'],
      },
      colors: {
        black: {
          DEFAULT: '#000000',
          soft: '#0A0A0A',
          card: '#1C1C1E', // Apple elevated dark background
          elevated: '#2C2C2E',
        },
        apple: {
          blue: '#0A84FF',
          yellow: '#FFD60A',
          green: '#30D158',
          red: '#FF453A',
          gray: '#98989D',
        },
        silver: {
          DEFAULT: '#FFFFFF',
          muted: '#EBEBF5', // iOS secondary text color equivalent
          dim: '#98989D',   // iOS tertiary text
        },
        glass: {
          light: 'rgba(255,255,255,0.04)',
          medium: 'rgba(255,255,255,0.08)',
          heavy: 'rgba(255,255,255,0.12)',
          border: 'rgba(255,255,255,0.1)',
          'border-bright': 'rgba(255,255,255,0.2)',
          highlight: 'rgba(10,132,255,0.15)', // Apple blue glow
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
      },
      backdropBlur: {
        xs: '4px',
        '2xl': '40px',
        '3xl': '80px', // Extra heavy blur for macOS vibrancy
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
        'glass-hover': '0 16px 48px 0 rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        'card-hover': '0 20px 40px rgba(0,0,0,0.5)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
        'blur-in': 'blurIn 0.8s ease forwards',
        'spin-slow': 'spin 8s linear infinite',
        shimmer: 'shimmer 2s infinite',
        'aurora': 'aurora 15s ease infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.9)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
        pulseGold: { '0%,100%': { boxShadow: '0 0 0 0 rgba(214,179,112,0)' }, '50%': { boxShadow: '0 0 30px 6px rgba(214,179,112,0.15)' } },
        blurIn: { '0%': { opacity: '0', filter: 'blur(20px)' }, '100%': { opacity: '1', filter: 'blur(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        aurora: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
