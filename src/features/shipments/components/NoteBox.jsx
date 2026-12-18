import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import { COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripMessageIcon } from '../../../assets/icons';

/**
 * Grey note with a message icon (trip notes).
 *
 * @param {string} text
 */
const NoteBox = ({ text }) => (
  <View style={styles.box}>
    <IconBox Icon={TripMessageIcon} size={ICON_SIZES.lg} />
    <AppText variant="footnote" color={COLORS.textBody} style={styles.text}>
      {text}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.lg,
    padding: SPACING.xl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.fieldBackground,
  },
  text: {
    flex: 1,
  },
});

export default memo(NoteBox);
