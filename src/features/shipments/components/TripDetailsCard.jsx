import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '../../../constants/theme';

/** [a, b, c, d, e] → [[a, b], [c, d], [e]] */
const pairs = items =>
  items.reduce((rows, item, index) => {
    if (index % 2 === 0) {
      rows.push([item]);
    } else {
      rows[rows.length - 1].push(item);
    }
    return rows;
  }, []);

const Detail = ({ label, value }) => (
  <View style={styles.cell}>
    <AppText variant="caption1" color={COLORS.textSecondary}>
      {label}
    </AppText>
    <AppText variant="subheadlineSemiBold">{value}</AppText>
  </View>
);

/**
 * Label / value pairs in two columns (Figma "Load").
 *
 * @param {Array} details - [{ label, value }]
 */
const TripDetailsCard = ({ details }) => (
  <View style={styles.card}>
    {pairs(details).map(row => (
      <View key={row[0].label} style={styles.row}>
        {row.map(detail => (
          <Detail key={detail.label} {...detail} />
        ))}
        {row.length === 1 ? <View style={styles.cell} /> : null}
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xl,
    padding: SPACING.s16,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.divider,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.s16,
  },
  cell: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(TripDetailsCard);
