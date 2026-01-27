/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "#FFFFFF",
        },
        background: "var(--color-bg)",
        surface: "var(--color-surface)",
        text: {
          primary: "var(--color-text-main)",
          muted: "var(--color-text-muted)",
        },
        border: "var(--color-border)",

        // Legacy/Utility colors
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        "grid-minor": "#334155", // Keeping these for 3D view for now
        "grid-major": "#475569",
        panel: "#1E293B",

        // Room fill palette
        room: {
          lavender: "#E8E0F0",
          teal: "#B2D8D8",
          sand: "#E8DCC8",
          green: "#C8E6C9",
          coral: "#FFCCBC",
          blue: "#BBDEFB",
          beige: "#F5F5DC",
          gray: "#E0E0E0",
        },
      },
      fontFamily: {
        sans: ["Urbanist", "system-ui", "sans-serif"],
        display: ["Fraunces", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        confetti: "confetti 1.5s ease-out forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        confetti: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
          "100%": {
            transform: "translateY(100vh) rotate(720deg)",
            opacity: "0",
          },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};
