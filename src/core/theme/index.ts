export const colorSchemes = {
  light: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    border: "#E2E8F0",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
    primary: "#0EA5E9",
    success: "#16A34A",
    danger: "#DC2626",
  },
  dark: {
    background: "#020617",
    surface: "#0F172A",
    border: "#1E293B",
    textPrimary: "#F8FAFC",
    textSecondary: "#94A3B8",
    primary: "#38BDF8",
    success: "#22C55E",
    danger: "#F87171",
  },
} as const;

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 14,
  pill: 999,
} as const;

export type ThemeMode = keyof typeof colorSchemes;
export type ThemeColors = (typeof colorSchemes)["light"];
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;

export const defaultThemeMode: ThemeMode = "light";

export const themeTokens = {
  colorSchemes,
  spacing,
  radius,
} as const;
