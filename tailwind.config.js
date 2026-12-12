module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        chai: { dark: "#2E1A0F", brown: "#4A2C1A", tea: "#B7773B", saffron: "#E8A33D", milk: "#FBF3E4", leaf: "#4F6B3A" },
      },
      fontFamily: { display: ["var(--font-display)", "serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
};
