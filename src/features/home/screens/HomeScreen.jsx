import React, { useCallback } from 'react';
import { Alert, Linking, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import NewTripBanner from '../components/NewTripBanner';
import CurrentTripCard from '../components/CurrentTripCard';
import StatTile from '../components/StatTile';
import { formatTruck, toCurrentTrip, toTripRequest } from '../../shipments/tripStatus';
import { useDriver } from '../../auth/hooks';
import { useDriverHome } from '../hooks';
import { EMPTY_VALUE, greeting, orEmpty } from '../../../utils/format';
import { COLORS, ICON_SIZES, SPACING, TEXT_FIT } from '../../../constants/theme';
import { HomeTruckIcon } from '../../../assets/icons';

// Primary button on the current trip card, by trip status.
const TRIP_ACTION = {
  IN_TRANSIT: 'Arrived',
  ACCEPTED: 'Start trip',
};

const notAvailableYet = () =>
  Alert.alert('Coming soon', 'This step is not available in the app yet.');

/** Home (tab) – the signed-in driver's trips and stats. */
const HomeScreen = ({ navigation }) => {
  const driver = useDriver();

  // From GET /driver/trips ("—" until loaded).
  // Commission has no backend data yet, so it always shows "—".
  const { home, error } = useDriverHome();
  const currentTrip = home?.currentTrip ? toCurrentTrip(home.currentTrip) : null;
  const truck = formatTruck(home?.currentTrip ?? home?.newTrip);
  const stats = [
    { label: 'Trips this month', value: orEmpty(home?.tripsThisMonth) },
    { label: 'Commission', value: EMPTY_VALUE },
    { label: 'POD pending', value: orEmpty(home?.podPending) },
  ];

  const navigateUrl = currentTrip?.navigateUrl;
  const openNavigation = useCallback(() => {
    Linking.openURL(navigateUrl).catch(() =>
      Alert.alert('Navigate', "Couldn't open the map app."),
    );
  }, [navigateUrl]);

  return (
    <ScreenLayout inTabs backgroundColor={COLORS.background} contentStyle={styles.content}>
      <View style={styles.greeting}>
        <AppText variant="subheadline" color={COLORS.textSecondary}>
          {greeting()}
        </AppText>
        {/* Long names: max 2 lines, shrink a little, then "…". */}
        <AppText
          variant="largeTitle"
          accessibilityRole="header"
          numberOfLines={TEXT_FIT.headerName.maxLines}
          ellipsizeMode="tail"
          adjustsFontSizeToFit
          minimumFontScale={TEXT_FIT.headerName.minScale}
        >
          {driver?.name}
        </AppText>
      </View>

      {truck ? (
        <View style={styles.truck}>
          <IconBox Icon={HomeTruckIcon} size={ICON_SIZES.lg} />
          <AppText variant="footnote" color={COLORS.textSecondary} style={styles.truckText}>
            {truck}
          </AppText>
        </View>
      ) : null}

      {home?.newTrip ? (
        <NewTripBanner
          title={
            home.newTripCount > 1 ? `${home.newTripCount} new trips assigned` : 'New trip assigned'
          }
          detail={toTripRequest(home.newTrip)}
          onPress={() => navigation.navigate('NewTripRequest', { tripId: home.newTrip.id })}
        />
      ) : null}

      <AppText variant="title3" accessibilityRole="header">
        Current trip
      </AppText>
      {currentTrip ? (
        <CurrentTripCard
          trip={currentTrip}
          actionTitle={TRIP_ACTION[currentTrip.status] ?? 'Open trip'}
          onNavigate={navigateUrl ? openNavigation : null}
          onAction={notAvailableYet}
        />
      ) : home ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.empty}>
          No trip in progress.
        </AppText>
      ) : error ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.empty}>
          {error.response
            ? 'Your trips could not be loaded.'
            : "Can't reach the server. Check your internet connection."}
        </AppText>
      ) : null}

      <View style={styles.stats}>
        {stats.map(stat => (
          <StatTile key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s18,
    paddingTop: SPACING.md,
  },
  greeting: {
    gap: SPACING.xxs,
  },
  truck: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  truckText: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
  },
  stats: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
});

export default HomeScreen;
