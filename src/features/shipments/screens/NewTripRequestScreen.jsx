import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import StatusChip from '../../../components/ui/StatusChip';
import CountdownCard from '../components/CountdownCard';
import NoteBox from '../components/NoteBox';
import RejectTripSheet from '../components/RejectTripSheet';
import RouteStops from '../components/RouteStops';
import TripDetailsCard from '../components/TripDetailsCard';
import { getRejectWindow, getTripStatus, toTripRequestDetail } from '../tripStatus';
import { useAcceptTrip, useNow, useRejectTrip, useTrip } from '../hooks';
import { formatDuration, formatTime, plural } from '../../../utils/format';
import { getErrorMessage } from '../../../utils/errors';
import { DRIVER_REJECT_WINDOW_HOURS } from '../../../constants/config';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '../../../constants/theme';

/**
 * New trip request (opened from the Home banner): trip details with
 * Accept / Reject. Data from GET /driver/trips/:id.
 */
const NewTripRequestScreen = ({ navigation, route }) => {
  const { tripId } = route.params;
  const { trip, error } = useTrip(tripId);
  const [accept, accepting] = useAcceptTrip(tripId);
  const [reject, rejecting] = useRejectTrip(tripId);
  const [rejectSheetVisible, setRejectSheetVisible] = useState(false);
  const now = useNow();

  const goBack = useCallback(() => navigation.goBack(), [navigation]);

  // Accept → back to Home, which reloads and shows the trip as the current trip.
  const handleAccept = useCallback(async () => {
    try {
      await accept();
      navigation.goBack();
      Alert.alert('Trip accepted', `${trip.bookingCode} is now on your trips.`);
    } catch (acceptError) {
      Alert.alert('Accept failed', getErrorMessage(acceptError));
    }
  }, [accept, navigation, trip]);

  const openRejectSheet = useCallback(() => setRejectSheetVisible(true), []);
  const closeRejectSheet = useCallback(() => setRejectSheetVisible(false), []);

  // Reject with a reason → back to Home; the planner reassigns the trip.
  const handleReject = useCallback(
    async reason => {
      try {
        await reject(reason);
        setRejectSheetVisible(false);
        navigation.goBack();
        Alert.alert('Trip rejected', `${trip.bookingCode} goes back to the planner.`);
      } catch (rejectError) {
        Alert.alert('Reject failed', getErrorMessage(rejectError));
      }
    },
    [reject, navigation, trip],
  );

  const navBar = { title: 'New trip', backLabel: 'Home', onBack: goBack };

  if (!trip) {
    return (
      <ScreenLayout navBar={navBar} contentStyle={styles.centered}>
        {error ? (
          <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.centerText}>
            {getErrorMessage(error)}
          </AppText>
        ) : (
          <ActivityIndicator color={COLORS.primary} />
        )}
      </ScreenLayout>
    );
  }

  const detail = toTripRequestDetail(trip);
  const status = getTripStatus(trip.status);
  const awaiting = trip.status === 'ASSIGNED';
  const rejectWindow = awaiting ? getRejectWindow(trip, now) : null;
  const canReject = !!rejectWindow && rejectWindow.minutesLeft > 0;

  const footer = awaiting ? (
    <>
      <View style={styles.actions}>
        <Button
          variant="danger"
          title="Reject"
          onPress={openRejectSheet}
          disabled={!canReject || accepting}
          style={styles.action}
        />
        <Button
          variant="primary"
          title={accepting ? 'Accepting…' : 'Accept trip'}
          onPress={handleAccept}
          disabled={accepting}
          style={styles.action}
        />
      </View>
      <AppText variant="caption1" color={COLORS.textSecondary} style={styles.centerText}>
        {canReject
          ? `You can reject within ${plural(DRIVER_REJECT_WINDOW_HOURS, 'hour')} of assignment (until ${formatTime(rejectWindow.deadline)}), with a reason.`
          : 'The time to reject this trip has passed. Contact the planner if you cannot take it.'}
      </AppText>
    </>
  ) : null;

  return (
    <ScreenLayout navBar={navBar} contentStyle={styles.content} footer={footer}>
      <View style={styles.top}>
        <AppText variant="footnoteSemiBold" color={COLORS.textSecondary}>
          {detail.code}
        </AppText>
        <StatusChip label={status.label} tone={status.tone} />
      </View>

      {detail.customerName ? (
        <AppText variant="title1" accessibilityRole="header">
          {detail.customerName}
        </AppText>
      ) : null}

      {canReject ? (
        <CountdownCard timeLeft={formatDuration(rejectWindow.minutesLeft)} progress={rejectWindow.progress} />
      ) : null}

      <View style={styles.card}>
        <RouteStops from={detail.from} to={detail.to} />
      </View>

      {detail.details.length ? <TripDetailsCard details={detail.details} /> : null}

      {detail.note ? <NoteBox text={`Note: ${detail.note}`} /> : null}

      {canReject ? (
        <RejectTripSheet
          visible={rejectSheetVisible}
          minutesLeft={rejectWindow.minutesLeft}
          rejecting={rejecting}
          onReject={handleReject}
          onClose={closeRejectSheet}
        />
      ) : null}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.xs,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  card: {
    padding: SPACING.s16,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.divider,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  action: {
    flex: 1,
    width: 'auto',
  },
});

export default NewTripRequestScreen;
