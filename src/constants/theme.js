export const COLORS = {
  bg: "#FFFFFF",
  surface: "#F4F8F7",
  surfaceAlt: "#E3EEEC",
  teal: "#5B8A8E",
  deepTeal: "#2D5A52",
  textMuted: "#6B8B86",
  textFaint: "#9DB5B1",
  green: "#7FB069",
  amber: "#E8A33D",
  red: "#D1495B",
  redBg: "#FCE9EB",
  white: "#FFFFFF",
};

export const SPACING = { xs: 6, sm: 10, md: 16, lg: 22, xl: 30 };
export const RADIUS = { sm: 12, md: 16, lg: 20, pill: 28 };
export const FONT_SIZES = { caption: 12, body: 14, bodyLg: 15, title: 19, display: 22 };

export function statusColor(status) {
  if (status === "green") return COLORS.green;
  if (status === "amber") return COLORS.amber;
  return COLORS.red;
}
