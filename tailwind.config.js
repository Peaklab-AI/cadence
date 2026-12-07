/** @type {import('tailwindcss').Config} */
// The peakLab look, as the landing site (peaklab.ai) and the Solutions by
// peakLab app (Bigfoot) wear it: Tailwind's slate ramp for neutrals, one teal
// accent taken from the logo, ink for buttons, Work Sans at 400/500 only.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A", // Slate 900
        secondary: "#1E293B", // Slate 800
        // The ink a primary button is filled with, and its hover.
        ink: {
          DEFAULT: "#0F172A",
          hover: "#1E293B",
        },
        // The accent: the logo's teal a step deeper, so white on it passes AA.
        // For focus, links, icons, selection and on/selected states; buttons
        // are ink, not the accent.
        brand: {
          DEFAULT: "#0E7C86",
          dark: "#0B5F68",
          light: "#7FDCCF",
          soft: "#E9F8F6",
        },
        accent: {
          slate: "#64748B", // Slate 500
          subtle: "#F1F5F9", // Slate 100
        },
      },
      fontFamily: {
        sans: ["Work Sans", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Work Sans", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      // Medium is the heaviest weight: emphasis comes from size, colour and
      // tracking. Semibold and bold resolve to medium so nothing outweighs it.
      fontWeight: {
        semibold: "500",
        bold: "500",
      },
      letterSpacing: {
        tight: "-0.01em",
        tighter: "-0.02em",
      },
      borderRadius: {
        // Every control (button, input, select, icon button) shares a corner.
        control: "12px",
      },
      // Two layers each: a tight contact shadow plus a soft ambient one.
      boxShadow: {
        sm: "0 1px 2px rgb(15 23 42 / 6%), 0 1px 1px rgb(15 23 42 / 4%)",
        md: "0 1px 3px rgb(15 23 42 / 6%), 0 6px 16px rgb(15 23 42 / 10%)",
        lg: "0 12px 32px rgb(15 23 42 / 16%)",
        xl: "0 24px 48px rgb(15 23 42 / 20%)",
      },
    },
  },
  plugins: [],
}
