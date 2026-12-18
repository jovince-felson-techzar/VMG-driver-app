import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import BottomSheet from '../../../components/ui/BottomSheet';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import { formatDuration } from '../../../utils/format';
import { DRIVER_REJECT_WINDOW_HOURS } from '../../../constants/config';
import {
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  INPUT_TEXT,
  OPACITY,
  RADIUS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import { TripCheckIcon } from '../../../assets/icons';

const OTHER = 'Other';
const REASONS = [
  'Truck in maintenance',
  'Not available on pickup date',
  'Load exceeds truck capacity',
  'Personal emergency',
  OTHER,
];

// Backend: reason 3–500 characters ("<reason> – <details>").
const MIN_DETAILS_LENGTH = 3;
const MAX_DETAILS_LENGTH = 400;

/** Text sent to the backend: the reason, plus the details when given ("Other" uses the details). */
const buildReason = (reason, details) => {
  const text = details.trim();
  if (reason === OTHER) {
    return text;
  }
  return text ? `${reason} – ${text}` : reason;
};

const ReasonRow = ({ label, selected, onSelect }) => (
  <Pressable
    onPress={() => onSelect(label)}
    accessibilityRole="radio"
    accessibilityState={{ checked: selected }}
    style={({ pressed }) => [styles.reason, pressed && styles.pressed]}
  >
    <View style={[styles.radio, selected && styles.radioSelected]} />
    <AppText variant={selected ? 'bodyMedium' : 'body'} style={styles.reasonLabel}>
      {label}
    </AppText>
  </Pressable>
);

/**
 * "Reject this trip?" sheet (Figma "Reject Sheet"): pick a reason, add
 * details, then reject. "Other" needs details.
 *
 * @param {boolean}  visible
 * @param {number}   minutesLeft - time left to reject
 * @param {boolean}  rejecting   - request in progress
 * @param {Function} onReject    - called with the reason text
 * @param {Function} onClose     - sheet closed (Cancel / backdrop)
 */
const RejectTripSheet = ({ visible, minutesLeft, rejecting, onReject, onClose }) => {
  const [reason, setReason] = useState(null);
  const [details, setDetails] = useState('');
  const [focused, setFocused] = useState(false);

  const detailsRequired = reason === OTHER;
  const valid =
    !!reason && (!detailsRequired || details.trim().length >= MIN_DETAILS_LENGTH);

  const handleClose = useCallback(() => {
    setReason(null);
    setDetails('');
    onClose();
  }, [onClose]);

  const handleReject = useCallback(
    () => onReject(buildReason(reason, details)),
    [onReject, reason, details],
  );

  return (
    <BottomSheet visible={visible} onClose={handleClose} grabber dismissable={!rejecting}>
      {close => (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AppText variant="title2" accessibilityRole="header">
            Reject this trip?
          </AppText>
          <AppText variant="subheadline" color={COLORS.textSecondary}>
            {`Rejection is allowed within a few hours of assignment (${DRIVER_REJECT_WINDOW_HOURS} h) and a reason is required. The planner will reassign the trip.`}
          </AppText>

          <GroupedList separatorInset={SPACING.none}>
            {REASONS.map(label => (
              <ReasonRow
                key={label}
                label={label}
                selected={reason === label}
                onSelect={setReason}
              />
            ))}
          </GroupedList>

          <View style={[styles.details, focused && styles.detailsFocused]}>
            <AppText variant="caption1" color={COLORS.primary}>
              Details
            </AppText>
            <TextInput
              value={details}
              onChangeText={setDetails}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={detailsRequired ? 'Enter details' : 'Enter details (optional)'}
              placeholderTextColor={COLORS.placeholder}
              selectionColor={COLORS.primary}
              multiline
              maxLength={MAX_DETAILS_LENGTH}
              style={styles.input}
            />
          </View>

          {valid ? (
            <View style={styles.status}>
              <IconBox Icon={TripCheckIcon} size={ICON_SIZES.sm} />
              <AppText variant="footnote" color={COLORS.successText} style={styles.statusText}>
                {`Reason selected · ${formatDuration(minutesLeft)} left to reject`}
              </AppText>
            </View>
          ) : null}

          <View style={styles.actions}>
            <Button
              variant="secondary"
              title="Cancel"
              onPress={close}
              disabled={rejecting}
              style={styles.action}
            />
            <Button
              variant="danger"
              title={rejecting ? 'Rejecting…' : 'Reject trip'}
              onPress={handleReject}
              disabled={!valid || rejecting}
              style={styles.action}
            />
          </View>
        </ScrollView>
      )}
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.xxl,
    paddingTop: SPACING.xxl,
  },
  reason: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.s13,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  radio: {
    width: CONTROL_SIZES.radio,
    height: CONTROL_SIZES.radio,
    borderRadius: RADIUS.full,
    borderWidth: BORDER_WIDTH.regular,
    borderColor: COLORS.radioBorder,
    backgroundColor: COLORS.white,
  },
  radioSelected: {
    borderWidth: BORDER_WIDTH.radioSelected,
    borderColor: COLORS.primary,
  },
  reasonLabel: {
    flex: 1,
  },
  details: {
    gap: SPACING.xs,
    padding: SPACING.xxl,
    borderWidth: BORDER_WIDTH.regular,
    borderColor: COLORS.divider,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.white,
  },
  detailsFocused: {
    borderColor: COLORS.primary,
  },
  input: {
    ...INPUT_TEXT,
    minHeight: SIZES.textAreaMinHeight,
    padding: SPACING.none,
    color: COLORS.textPrimary,
    textAlignVertical: 'top',
    includeFontPadding: false,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  statusText: {
    flex: 1,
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

export default RejectTripSheet;
