/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: '#0a0a0f',
                    secondary: '#12121a',
                    card: '#1a1a24',
                    elevated: '#22222e'
                },
                text: {
                    primary: '#e8e6e3',
                    secondary: '#9a9590',
                    muted: '#5c5955',
                    accent: '#c9a227',
                    inverse: '#0a0a0f'
                },
                accent: {
                    gold: {
                        DEFAULT: '#c9a227',
                        dim: '#8b7019',
                        glow: 'rgba(201, 162, 39, 0.5)'
                    },
                    purple: {
                        DEFAULT: '#6b4c9a',
                        dim: '#4a3570',
                        glow: 'rgba(107, 76, 154, 0.5)'
                    }
                },
                border: {
                    subtle: 'rgba(201, 162, 39, 0.15)',
                    accent: 'rgba(201, 162, 39, 0.4)'
                }
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'serif'],
                sans: ['"Inter"', 'sans-serif']
            },
            backgroundImage: {
                'gradient-mystic': 'linear-gradient(135deg, #0a0a0f 0%, #1a1528 50%, #0a0a0f 100%)',
                'gradient-gold': 'linear-gradient(135deg, #c9a227 0%, #8b7019 100%)'
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 3s ease-in-out infinite'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                glow: {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(201,162,39,0.2)' },
                    '50%': { boxShadow: '0 0 20px rgba(201,162,39,0.5)' }
                }
            }
        }
    },
    plugins: [],
}
