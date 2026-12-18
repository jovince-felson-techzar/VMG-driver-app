import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import TabBar from '../components/layout/TabBar';
import { TabsContext } from '../components/layout/TabsContext';
import { COLORS } from '../constants/theme';
import { usePushNotifications } from '../hooks/usePushNotifications';
import {
  TabEarningsIcon,
  TabHelpIcon,
  TabHomeActiveIcon,
  TabProfileIcon,
  TabTripsIcon,
} from '../assets/icons';

/*
 * Tab screens are required the first time their tab is opened (same
 * lazy loading as the stack screens in navigation.jsx).
 *
 * Only Home has a screen so far; the other tabs are shown as in the
 * design but are not selectable yet (`disabled`). Give a tab its
 * `getComponent` + `ActiveIcon` when its screen is built.
 */
const TABS = [
  {
    key: 'home',
    label: 'Home',
    Icon: TabHomeActiveIcon, // Home is the only selectable tab, so it is always active
    ActiveIcon: TabHomeActiveIcon,
    getComponent: () => require('../features/home/screens/HomeScreen').default,
  },
  { key: 'trips', label: 'Trips', Icon: TabTripsIcon, disabled: true },
  { key: 'earnings', label: 'Earnings', Icon: TabEarningsIcon, disabled: true },
  { key: 'help', label: 'Help', Icon: TabHelpIcon, disabled: true },
  { key: 'profile', label: 'Profile', Icon: TabProfileIcon, disabled: true },
];

/**
 * Main app after sign-in: tab screens + the bottom tab bar.
 *
 * Opened tabs stay mounted (hidden when not selected), so each tab keeps
 * its scroll position and state. Other screens open a tab with
 * `navigation.popTo('MainTabs', { tab: 'home' })`.
 */
const MainTabs = ({ navigation, route }) => {
  const [activeKey, setActiveKey] = useState(route.params?.tab ?? 'home');
  const [openedKeys, setOpenedKeys] = useState(() => [activeKey]);

  // Push notifications for the signed-in driver (new / reassigned / cancelled trips).
  usePushNotifications();

  const switchTab = useCallback(key => {
    setActiveKey(key);
    setOpenedKeys(keys => (keys.includes(key) ? keys : [...keys, key]));
  }, []);

  // A tab requested through route params (e.g. "Back to home").
  const requestedTab = route.params?.tab;
  const requestedAt = route.params?.at;
  useEffect(() => {
    if (requestedTab) {
      switchTab(requestedTab);
    }
  }, [requestedTab, requestedAt, switchTab]);

  return (
    <TabsContext.Provider value={switchTab}>
      <View style={styles.screen}>
        {TABS.filter(tab => tab.getComponent && openedKeys.includes(tab.key)).map(tab => {
          const Screen = tab.getComponent();
          return (
            <View key={tab.key} style={[styles.page, tab.key !== activeKey && styles.hidden]}>
              <Screen navigation={navigation} route={route} />
            </View>
          );
        })}
        <TabBar tabs={TABS} activeKey={activeKey} onSelect={switchTab} />
      </View>
    </TabsContext.Provider>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  page: {
    flex: 1,
  },
  hidden: {
    display: 'none',
  },
});

export default MainTabs;
