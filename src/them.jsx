export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // light mode
          primary: {
            main: "#000",
          },
        }
      : {
          // dark mode
          primary: {
            main: "#fff",
          },
        }),
  },
});
