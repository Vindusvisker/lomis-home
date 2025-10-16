export const themeConfig = {
  light: {
    primary: {
      DEFAULT: "35 100% 52%", // Orange
      foreground: "0 0% 100%",
    },
    secondary: {
      DEFAULT: "140 15% 92%", // Pale sage
      foreground: "150 15% 20%",
    },
    accent: {
      DEFAULT: "15 70% 55%", // Terracotta
      foreground: "0 0% 100%",
    },
    background: "60 20% 98%", // Soft white
    foreground: "150 15% 20%", // Deep forest
    card: {
      DEFAULT: "0 0% 100%", // Pure white cards
      foreground: "150 15% 20%",
    },
    popover: {
      DEFAULT: "0 0% 100%",
      foreground: "150 15% 20%",
    },
    muted: {
      DEFAULT: "140 12% 90%", // Muted sage
      foreground: "150 8% 35%", // Forest gray
    },
    border: "140 12% 85%",
    input: "140 12% 85%",
    ring: "35 100% 52%", // Orange focus rings
    destructive: {
      DEFAULT: "0 70% 50%",
      foreground: "0 0% 100%",
    },
    success: "196 52% 74%",
    warning: "34 89% 85%",
    error: "10 100% 86%",
  },
  dark: {
    primary: {
      DEFAULT: "35 100% 52%", // Keep orange vibrant in dark mode
      foreground: "0 0% 100%",
    },
    secondary: {
      DEFAULT: "140 15% 15%", // Dark sage
      foreground: "140 15% 92%",
    },
    accent: {
      DEFAULT: "15 70% 55%", // Terracotta
      foreground: "0 0% 100%",
    },
    background: "150 10% 8%", // Dark forest
    foreground: "60 20% 98%", // Light text
    card: {
      DEFAULT: "150 8% 12%", // Slightly lighter dark
      foreground: "60 20% 98%",
    },
    popover: {
      DEFAULT: "150 8% 12%",
      foreground: "60 20% 98%",
    },
    muted: {
      DEFAULT: "140 10% 20%", // Dark muted sage
      foreground: "140 12% 65%",
    },
    border: "140 10% 25%",
    input: "140 10% 20%",
    ring: "35 100% 52%", // Orange focus rings
    destructive: {
      DEFAULT: "0 62.8% 30.6%",
      foreground: "60 20% 98%",
    },
    success: "196 100% 14%",
    warning: "34 51% 25%",
    error: "10 39% 43%",
  },
} as const

export type ThemeMode = keyof typeof themeConfig
export type ThemeColors = typeof themeConfig.light
