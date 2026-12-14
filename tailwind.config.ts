import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        heading: [
          "var(--font-sora)",
          "Sora",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        // Neutral cool-gray ramp used throughout the UI.
        gray: {
          50: "#FAFBFC",
          100: "#F3F5F8", // Cool Gray 100
          200: "#E8EBF0",
          300: "#DCE2E9", // Cool Gray 300
          400: "#B9C1CC",
          500: "#848F9E",
          600: "#5B6472", // Cool Gray 800 (muted text)
          700: "#404854",
          800: "#262C34",
          900: "#10151C", // Brand black
        },
        pidein: {
          // Primary palette
          blue: "#0041C0",    // Primary — deep blue
          accent: "#00B8D4",  // Accent — attention-drawing only
          black: "#10151C",   // Brand black
          white: "#FFFFFF",
          // Secondary palette
          "blue-02": "#002F6C",
          "blue-03": "#001A3D",
          "gray-800": "#5B6472", // Cool Gray 800 — muted text
          "gray-300": "#DCE2E9", // Cool Gray 300 — borders/dividers
          "gray-100": "#F3F5F8", // Cool Gray 100 — light surfaces
        },
      },
      backgroundImage: {
        "pidein-deep": "linear-gradient(180deg, #002F6C 0%, #001A3D 100%)",
        "pidein-light": "linear-gradient(180deg, #D9E6FF 0%, #9FC0FF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
