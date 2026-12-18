import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import { BORDER_WIDTH, COLORS, CONTROL_SIZES, RADIUS, SPACING } from '../../../constants/theme';

const DASHES = Array.from({ length: CONTROL_SIZES.routeDash.count });

/** Hollow dot – dashes – filled dot, linking pickup and drop-off. */
const RouteRail = () => (
  <View style={styles.rail}>
    <View style={[styles.dot, styles.dotHollow]} />
    {DASHES.map((_, index) => (
      <View key={index} style={styles.dash} />
    ))}
    <View style={[styles.dot, styles.dotFilled]} />
  </View>
);

const Stop = ({ place, detail }) => (
  <View style={styles.stop}>
    <AppText variant="headline">{place}</AppText>
    {detail ? (
      <AppText variant="footnote" color={COLORS.textSecondary}>
        {detail}
      </AppText>
    ) : null}
  </View>
);

/**
 * Pickup → drop-off with the route rail (Figma "Route").
 *
 * @param {object} from - { place, detail }
 * @param {object} to   - { place, detail }
 */
const RouteStops = ({ from, to }) => (
  <View style={styles.route}>
    <RouteRail />
    <View style={styles.stops}>
      <Stop {...from} />
      <Stop {...to} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  route: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  rail: {
    alignItems: 'center',
    gap: SPACING.xxxs,
    paddingTop: SPACING.xs,
  },
  dot: {
    width: CONTROL_SIZES.routeDot,
    height: CONTROL_SIZES.routeDot,
    borderRadius: RADIUS.full,
  },
  dotHollow: {
    borderWidth: BORDER_WIDTH.routeDot,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  dotFilled: {
    backgroundColor: COLORS.primary,
  },
  dash: {
    width: CONTROL_SIZES.routeDash.width,
    height: CONTROL_SIZES.routeDash.height,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.radioBorder,
  },
  stops: {
    flex: 1,
    gap: SPACING.xxl,
  },
  stop: {
    gap: SPACING.px,
  },
});

export default memo(RouteStops);
