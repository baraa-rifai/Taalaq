import { useState, useEffect, useMemo } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => localStorage.getItem("tq_theme") || "light");

  useEffect(() => {
    localStorage.setItem("tq_theme", mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: mode === "light" ? "#1e3a8a" : "#38bdf8" },
          secondary: { main: "#0284c7" },
          background: {
            default: mode === "light" ? "#f8fafc" : "#0b1120",
            paper: mode === "light" ? "#ffffff" : "#1e293b",
          },
        },
        typography: {
          fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
        },
        shape: {
          borderRadius: 10,
        },
        components: {
          MuiTableCell: {
            styleOverrides: {
              head: {
                backgroundColor: mode === "dark" ? "#111827" : "#f1f5f9",
                color: mode === "dark" ? "#e2e8f0" : "#0f172a",
                fontWeight: 700,
                borderBottomColor:
                  mode === "dark" ? "rgba(148, 163, 184, 0.2)" : "#e2e8f0",
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};