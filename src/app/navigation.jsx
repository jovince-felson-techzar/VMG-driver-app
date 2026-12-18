import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableFreeze } from 'react-native-screens';
import LoginScreen from '../features/auth/screens/LoginScreen';
import { getInitialRoute } from '../features/auth/hooks';

// Pause rendering of screens that are not visible (better performance)
enableFreeze(true);

const Stack = createNativeStackNavigator();

// Screens draw their own headers (Figma)
const noHeader = { headerShown: false };
const mainTabsOptions = { gestureEnabled: false };

/*
 * Screens other than Login are loaded lazily with `getComponent`:
 * their code is only evaluated the first time they are opened.
 */
const Navigation = () => {
  // Saved driver session → main tabs, otherwise Login (null while checking).
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    getInitialRoute()
      .then(setInitialRoute)
      .catch(() => setInitialRoute('Login'));
  }, []);

  if (!initialRoute) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={noHeader}>
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Main app (tabs) */}
        <Stack.Screen
          name="MainTabs"
          options={mainTabsOptions}
          getComponent={() => require('./tabs').default}
        />

        {/* Trips */}
        <Stack.Screen
          name="NewTripRequest"
          getComponent={() =>
            require('../features/shipments/screens/NewTripRequestScreen').default
          }
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
