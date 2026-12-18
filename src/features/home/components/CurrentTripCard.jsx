import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import StatusChip from '../../../components/ui/StatusChip';
import RouteStops from '../../shipments/components/RouteStops';
import { getTripStatus } from '../../shipments/tripStatus';
import { BORDER_WIDTH, COLORS, RADIUS, SHADOWS, SPACING } from '../../../constants/theme';

/**
 * Trip being driven now (Figma "Current Trip").
 *
 * @param {object}   trip          - toCurrentTrip() in shipments/tripStatus.js
 * @param {string}   actionTitle   - primary button ("Arrived")
 * @param {Function} onNavigate    - "Navigate" (hidden when there is no stop to go to)
 * @param {Function} onAction      - primary button
 */
const CurrentTripCard = ({ trip, actionTitle, onNavigate, onAction }) => {
  const status = getTripStatus(trip.status);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <AppText variant="footnoteSemiBold" color={COLORS.textSecondary} style={styles.title}>
          {trip.title}
        </AppText>
        <StatusChip label={status.label} tone={status.tone} />
      </View>

      <RouteStops from={trip.from} to={trip.to} />

      <View style={styles.actions}>
        {onNavigate ? (
          <Button variant="tinted" title="Navigate" onPress={onNavigate} style={styles.action} />
        ) : null}
        <Button variant="primary" title={actionTitle} onPress={onAction} style={styles.action} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xl,
    padding: SPACING.s16,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.divider,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.card,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  title: {
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  action: {
    flex: 1,
    width: 'auto',
  },
});

export default memo(CurrentTripCard);
