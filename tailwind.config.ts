import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        // Stays white in dark mode, for cards that sit on pastel or plum
        paper: "#ffffff",
        ink: "hsl(var(--ink) / <alpha-value>)",
        plum: { DEFAULT: "hsl(var(--plum) / <alpha-value>)", deep: "hsl(var(--plum-deep) / <alpha-value>)" },
        lilac: { DEFAULT: "hsl(var(--lilac) / <alpha-value>)", soft: "hsl(var(--lilac-soft) / <alpha-value>)" },
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        yaracheck: {
          blue: "hsl(var(--yaracheck-blue) / <alpha-value>)",
          darkBlue: "hsl(var(--yaracheck-darkBlue) / <alpha-value>)",
          lightBlue: "hsl(var(--yaracheck-lightBlue) / <alpha-value>)",
          orange: "hsl(var(--yaracheck-orange) / <alpha-value>)",
          darkGray: "hsl(var(--yaracheck-darkGray) / <alpha-value>)",
        },
        // Keep backward compatibility
        padiman: {
          blue: "hsl(var(--yaracheck-blue) / <alpha-value>)",
          darkBlue: "hsl(var(--yaracheck-darkBlue) / <alpha-value>)",
          lightBlue: "hsl(var(--yaracheck-lightBlue) / <alpha-value>)",
          orange: "hsl(var(--yaracheck-orange) / <alpha-value>)",
          darkGray: "hsl(var(--yaracheck-darkGray) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
