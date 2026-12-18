import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import { COLORS, CONTROL_SIZES, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripClockIcon } from '../../../assets/icons';

/**
 * "Respond within 2 h 15 m" with a shrinking bar (Figma "Countdown").
 *
 * @param {string} timeLeft - "2 h 15 m"
 * @param {number} progress - share of the time still left, 0 – 1
 */
const CountdownCard = ({ timeLeft, progress }) => (
  <View style={styles.card} accessible accessibilityLabel={`Respond within ${timeLeft}`}>
    <View style={styles.row}>
      <IconBox Icon={TripClockIcon} size={ICON_SIZES.lg} />
      <AppText variant="subheadlineSemiBold" color={COLORS.primary} style={styles.label}>
        Respond within
      </AppText>
      <AppText variant="headline" color={COLORS.primary}>
        {timeLeft}
      </AppText>
    </View>
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.round(progress * 100)}%` }]} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    gap: SPACING.md,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primaryTint,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  label: {
    flex: 1,
  },
  track: {
    height: CONTROL_SIZES.countdownBar,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  fill: {
    height: '100%',
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
});

export default memo(CountdownCard);
