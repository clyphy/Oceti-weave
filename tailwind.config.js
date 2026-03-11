const { themeColors } = require("./theme.config");
const plugin = require("tailwindcss/plugin");

// Oceti Weave brand colors
const oceti_colors = {
  fire: "#FF6B35",
  earth: "#8B4513",
  prairie: "#D4A574",
  smoke: "#6B7280",
  sage: "#9CAF88",
  storm: "#4A5568",
};

const tailwindColors = Object.fromEntries(
  Object.entries(themeColors).map(([name, swatch]) => [
    name,
    {
      DEFAULT: `var(--color-${name})`,
      light: swatch.light,
      dark: swatch.dark,
    },
  ]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  // Scan all component and app files for Tailwind classes
  content: [
    "./app/**/*.{js,ts,tsx}",
    "./components/**/*.{js,ts,tsx}",
    "./lib/**/*.{js,ts,tsx}",
    "./hooks/**/*.{js,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ...tailwindColors,
        fire: oceti_colors.fire,
        earth: oceti_colors.earth,
        prairie: oceti_colors.prairie,
        smoke: oceti_colors.smoke,
        sage: oceti_colors.sage,
        storm: oceti_colors.storm,
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant("light", ':root:not([data-theme="dark"]) &');
      addVariant("dark", ':root[data-theme="dark"] &');
    }),
  ],
};
