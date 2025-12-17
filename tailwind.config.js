/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#A3E635", // Lime green pop
        "primary-dark": "#65A30D",
        "accent": "#FACC15", // Bright yellow
        "secondary": "#67E8F9", // Cyan pop
        "hot-pink": "#F472B6", // Fun pink accent
        "background-light": "#FFFBEB", // Very light warm beige
        "background-dark": "#1C1917",
        "surface": "#ffffff",
        "surface-light": "#ffffff",
        "surface-dark": "#292524",
        "text-main": "#1F2937",
        "text-muted": "#4B5563",
        // Aliases for compatibility
        "dark": "#1F2937",
        "card": "#FFFFFF",
      },
      fontFamily: {
        display: ['Fredoka', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        'cartoon': '5px 5px 0px 0px #000000',
        'cartoon-sm': '3px 3px 0px 0px #000000',
        'cartoon-hover': '3px 3px 0px 0px #000000',
        'cartoon-xl': '10px 10px 0px 0px #000000',
        'card': '8px 8px 0px 0px #1F2937',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        'blob': "40% 60% 70% 30% / 40% 50% 60% 50%",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "bounce-slow": "bounce 3s infinite",
        "wiggle": "wiggle 1s ease-in-out infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        }
      }
    },
  },
  plugins: [],
}
