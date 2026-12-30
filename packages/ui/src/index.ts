export const GRAO_THEME_TOKENS = {
  colors: {
    canvas: "#f7f5f0",
    surface: "#ffffff",
    ink: "#1c241e",
    muted: "#536056",
    accent: "#215a3f",
    accentSoft: "#e4f0e8",
    earth: "#9a5b25",
    border: "#dce2dc",
  },
} as const;

export function formatWorkplaceLabel(value: string): string {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" / ");
}
