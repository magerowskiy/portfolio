/**
 * Central color palette for the Portfolio site (Ink studio theme).
 * Single source of truth used across CSS tokens, GlowCard accents, and UI components.
 */
export const palette = {
  surface: {
    canvas: "#07080d",
    well: "#0b0d14",
    card: "#11141c",
    raised: "#1a1e28",
    elevated: "#232836",
  },
  text: {
    primary: "#eef0f5",
    secondary: "#a3a9b8",
    muted: "#7a8296",
  },
  border: {
    hairline: "rgba(238, 240, 245, 0.08)",
    hover: "rgba(238, 240, 245, 0.18)",
    topHighlight: "rgba(238, 240, 245, 0.09)",
  },
  accent: {
    cobalt: {
      hex: "#60a5fa",
      rgb: "96, 165, 250",
    },
    studio: {
      hex: "#94a3b8",
      rgb: "148, 163, 184",
    },
    amber: {
      hex: "#fbbf24",
      rgb: "251, 191, 36",
    },
    positive: {
      hex: "#4cc38a",
      rgb: "76, 195, 138",
    },
  },
} as const;
