"use client";
import * as React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import NextAppDirEmotionCacheProvider from "./EmotionCache";
import { createPortfolioTheme } from "../../theme";
import { ThemeModeProvider, useThemeMode } from "../../contexts/ThemeContext";

function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  const theme = React.useMemo(() => createPortfolioTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextAppDirEmotionCacheProvider options={{ key: "mui" }}>
      <ThemeModeProvider>
        <ThemeProviderWrapper>{children}</ThemeProviderWrapper>
      </ThemeModeProvider>
    </NextAppDirEmotionCacheProvider>
  );
}
