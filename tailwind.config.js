module.exports = {
  theme: {
    extend: {
      animation: {
        'liquid-flow': 'liquid-flow 1.5s ease-in-out infinite',
        'split-left': 'split-left 0.6s ease-out forwards',
        'split-right': 'split-right 0.6s ease-out forwards',
      },
      keyframes: {
        'liquid-flow': {
          '0%': { 
            transform: 'translateX(-100%) skewX(-15deg)', 
            opacity: '0' 
          },
          '50%': { 
            opacity: '1' 
          },
          '100%': { 
            transform: 'translateX(100%) skewX(-15deg)', 
            opacity: '0' 
          }
        },
        'split-left': {
          '0%': { 
            transform: 'translateX(-100%) skewX(-12deg)' 
          },
          '100%': { 
            transform: 'translateX(0) skewX(-12deg)' 
          }
        },
        'split-right': {
          '0%': { 
            transform: 'translateX(100%) skewX(12deg)' 
          },
          '100%': { 
            transform: 'translateX(0) skewX(12deg)' 
          }
        }
      }
    }
  }
};