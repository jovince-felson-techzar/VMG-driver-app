/**
 * App colour palette – taken from the Figma colour variables.
 * Use these keys everywhere instead of hard-coded colour values.
 */
export const COLORS = {
  // Brand
  primary: '#014991', // brand/primary
  primaryLight: '#0A5DB8', // start colour of the primary button gradient
  primaryTint: '#E8F0FA', // brand/primary-tint

  // On the brand colour
  onPrimaryTint: 'rgba(255, 255, 255, 0.16)', // bell circle on the "New trip" banner

  // Neutrals
  white: '#FFFFFF', // neutral/0
  background: '#F7F7FA', // neutral/50
  fieldBackground: '#F2F2F7', // neutral/100
  divider: '#E5E5EA', // neutral/200 (card borders)
  radioBorder: '#C7C7CC', // neutral/300 (route rail dashes)

  // Text
  textPrimary: '#1D1D1F', // neutral/900
  textBody: '#3C3C43', // neutral/700 (note text)
  textSecondary: '#6E6E73', // neutral/600
  textTertiary: '#8E8E93', // neutral/500 (inactive tab labels)
  placeholder: '#AEAEB2', // neutral/400 (placeholder text in the design)

  // Lines & borders
  separator: 'rgba(60, 60, 67, 0.2)',
  border: 'rgba(0, 0, 0, 0.12)',
  borderSubtle: 'rgba(0, 0, 0, 0.05)',
  tabBar: 'rgba(255, 255, 255, 0.94)',
  backdrop: 'rgba(0, 0, 0, 0.4)', // behind bottom sheets

  // Status
  danger: '#FF3B30', // danger/500
  dangerTint: '#FFE5E3', // danger/100
  successText: '#1E8E3E', // success/700
  warningSurface: '#FFF1DE', // warning/100
  warningText: '#C25E00', // warning/700
};
