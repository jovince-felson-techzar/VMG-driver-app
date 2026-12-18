import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import { AVATAR_SIZES, COLORS, ICON_SIZES, OPACITY, RADIUS, SPACING } from '../../../constants/theme';
import { HomeBellIcon, HomeChevronIcon } from '../../../assets/icons';

/**
 * Brand-blue banner for trips waiting to be accepted (Figma "New Trip Banner").
 *
 * @param {string}   title   - "New trip assigned"
 * @param {string}   detail  - "TRP-24032 · Taiping → Shah Alam"
 * @param {Function} onPress - opens the trip request
 */
const NewTripBanner = ({ title, detail, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={`${title}. ${detail}`}
    style={({ pressed }) => [styles.banner, pressed && styles.pressed]}
  >
    <View style={styles.bellCircle}>
      <IconBox Icon={HomeBellIcon} size={ICON_SIZES.xl} />
    </View>
    <View style={styles.text}>
      <AppText variant="headline" color={COLORS.white}>
        {title}
      </AppText>
      <AppText variant="footnote" color={COLORS.white}>
        {detail}
      </AppText>
    </View>
    <IconBox Icon={HomeChevronIcon} size={ICON_SIZES.lg} />
  </Pressable>
);

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.primary,
  },
  pressed: {
    opacity: OPACITY.dimmed,
  },
  // The design's white circle hides the white bell, so the circle is a light tint instead.
  bellCircle: {
    width: AVATAR_SIZES.sm,
    height: AVATAR_SIZES.sm,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.onPrimaryTint,
  },
  text: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(NewTripBanner);
