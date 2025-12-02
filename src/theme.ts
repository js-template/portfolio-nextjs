import { Roboto } from "next/font/google";
import { createTheme, ThemeOptions, PaletteMode } from "@mui/material/styles";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Custom color palette based on the portfolio design
const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      main: "#FF6B35", // Orange accent color from design
      light: "#FF8A5B",
      dark: "#E55A2B",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#2196F3", // Blue accent
      light: "#64B5F6",
      dark: "#1976D2",
      contrastText: "#FFFFFF",
    },
    background: {
      default: mode === "light" ? "#FAFAFA" : "#121212",
      paper: mode === "light" ? "#FFFFFF" : "#1E1E1E",
    },
    text: {
      primary: mode === "light" ? "#2C2C2C" : "#FFFFFF",
      secondary: mode === "light" ? "#666666" : "#B3B3B3",
    },
    divider: mode === "light" ? "#E0E0E0" : "#333333",
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: "1.125rem",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
  },
  spacing: 8,
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow:
            mode === "light"
              ? "0 2px 8px rgba(0,0,0,0.1)"
              : "0 2px 8px rgba(0,0,0,0.3)",
          transition: "box-shadow 0.3s ease-in-out, transform 0.2s ease-in-out",
          "&:hover": {
            boxShadow:
              mode === "light"
                ? "0 4px 16px rgba(0,0,0,0.15)"
                : "0 4px 16px rgba(0,0,0,0.4)",
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
          padding: "10px 24px",
        },
        contained: {
          boxShadow: "0 2px 8px rgba(255, 107, 53, 0.3)",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(255, 107, 53, 0.4)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          ...(ownerState.severity === "info" && {
            backgroundColor: "#60a5fa",
          }),
        }),
      },
    },
  },
});

export const createPortfolioTheme = (mode: PaletteMode) =>
  createTheme(getDesignTokens(mode));

// Default light theme
const theme = createPortfolioTheme("light");

export default theme;
