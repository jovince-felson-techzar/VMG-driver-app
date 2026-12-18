/**
 * Spacing, radius, border and shadow tokens – from the Figma
 * "space/*" and "radius/*" variables and "Shadow/*" effects.
 * Use these instead of raw numbers.
 */
export const SPACING = {
  none: 0,
  px: 1, // stop name → stop detail on the trip card
  xxs: 2,
  xxxs: 3,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  s13: 13, // reason rows (vertical)
  xxl: 14,
  s16: 16,
  s18: 18,
  s24: 24,
  s28: 28,
  s36: 36,
  s48: 48,

  // Common layout values
  screenX: 24, // horizontal screen padding
};

export const RADIUS = {
  xl: 14, // buttons, grouped rows
  xxl: 16, // cards
  xxxxl: 28, // login logo card
  full: 999,
};

/** Border / stroke widths. */
export const BORDER_WIDTH = {
  hairline: 0.5, // list separators
  thin: 1, // logo card, cards, outline button
  regular: 1.5, // unselected radio, focused text box
  routeDot: 3.5, // hollow route dot ring
  radioSelected: 6, // selected radio ring
};

/** Shared shadows (Figma "Shadow/*" effects). */
export const SHADOWS = {
  button: '0px 8px 20px -6px rgba(1, 73, 145, 0.25)', // Shadow/Brand · button
  sheet: '0px -8px 24px 0px rgba(0, 0, 0, 0.1)', // Shadow/Sheet
  card: '0px 4px 16px 0px rgba(0, 0, 0, 0.05)', // Shadow/SM · card
  logo: '0px 1px 3px 0px rgba(0, 0, 0, 0.04), 0px 12px 32px 0px rgba(1, 73, 145, 0.12)', // Shadow/Brand · logo
};
