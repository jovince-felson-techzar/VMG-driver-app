/**
 * Size tokens – icon frames, controls and component dimensions
 * from the Figma design. Change a value here and every component /
 * screen using it updates.
 */

/** Icon frame sizes (square, in dp). Render glyphs with <IconBox size={…} />. */
export const ICON_SIZES = {
  sm: 16, // chip icons, phone link
  lg: 18, // truck line, banner chevron
  xl: 20, // banner bell
  default: 22, // field icons
  xxl: 26, // tab bar icons
  nav: 28, // nav bar back chevron
};

/** Circular icon backgrounds. */
export const AVATAR_SIZES = {
  sm: 40, // bell circle on the "New trip" banner
};

/** Small controls. */
export const CONTROL_SIZES = {
  statusDot: 6, // status chip dot
  radio: 20, // reject reason radio
  grabber: { width: 36, height: 5 }, // bottom sheet handle
  countdownBar: 6, // "Respond within" progress bar
  routeDot: 12, // trip card route rail dot
  routeDash: { width: 2, height: 4, count: 5 }, // trip card route rail dashes
};

/** Component dimensions. */
export const SIZES = {
  navBarHeight: 44,
  navBarSideWidth: 108,
  tabBarHeight: 49, // tab bar without the bottom inset
  buttonHeight: 54,
  fieldRowHeight: 56,
  fieldSeparatorInset: 50, // login: 16 padding + 22 icon + 12 gap
  sheetMaxHeightRatio: 0.9, // bottom sheet max height = 90% of the screen
  textAreaMinHeight: 44, // reject details box (2 lines)
  minBottomInset: 16, // bottom space when the device has no gesture bar
  logoCard: 112,
  logo: { width: 88, height: 60 },
};

/** Opacity values for interaction states. */
export const OPACITY = {
  pressed: 0.5,
  dimmed: 0.85,
};
