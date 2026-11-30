"use client";

import { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export default function ThemeRegistry({ children }) {
  const [theme] = useState(() =>
    createTheme({
      palette: {
        mode: "dark",
        primary: {
          main: "#6366f1",
        },
        secondary: {
          main: "#d4af37",
        },
        warning: {
          main: "#d4af37",
        },
        background: {
          default: "#0f1117",
          paper: "#1e293b",
        },
      },
      shape: {
        borderRadius: 10,
      },
    })
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}