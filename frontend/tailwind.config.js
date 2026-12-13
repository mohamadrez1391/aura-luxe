/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#d4af37",
        "primary-fixed": "#f2ca50",
        "primary-fixed-dim": "#e9c349",
        "on-primary": "#1a1200",
        "on-primary-container": "#3d2e00",
        "surface": "#0a0c0d",
        "surface-dim": "#0a0c0d",
        "surface-container": "#121415",
        "surface-container-low": "#151718",
        "surface-container-high": "#1e2021",
        "surface-container-highest": "#282a2b",
        "surface-container-lowest": "#080a0b",
        "surface-bright": "#2f3132",
        "surface-variant": "#1a1c1d",
        "on-surface": "#e8e6e3",
        "on-surface-variant": "#9a9590",
        "background": "#0a0c0d",
        "on-background": "#e8e6e3",
        "secondary": "#c9c5c0",
        "secondary-container": "#3a3835",
        "on-secondary": "#1c1b1a",
        "outline": "#6b6560",
        "outline-variant": "#3d3a36",
        "error": "#ffb4ab",
        "error-container": "#93000a",
        "tertiary": "#d0cdca",
        "tertiary-container": "#4a4845",
      },
      fontFamily: {
        "display": ["Playfair Display", "Vazirmatn", "Georgia", "serif"],
        "body": ["Vazirmatn", "Geist", "system-ui", "sans-serif"],
        "label": ["Vazirmatn", "Geist", "system-ui", "sans-serif"],
        "mono": ["Geist Mono", "monospace"],
      },
      spacing: {
        "gutter": "24px",
        "edge": "80px",
        "edge-sm": "20px",
      },
      maxWidth: {
        "container": "1400px",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
      },
      animation: {
        "shimmer": "shimmer 3s ease-in-out infinite",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-gold": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
}
