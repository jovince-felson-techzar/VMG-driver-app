import { useCallback, useState, useSyncExternalStore } from 'react';
import { Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authService, settingService } from '../../services';
import { getItem, removeItem, setItem } from '../../utils/storage';
import { DRIVER_ROLE, STORAGE_KEYS } from '../../constants/config';
import { getErrorMessage } from '../../utils/errors';
import { sessionStore } from './sessionStore';

const isDriver = user => user?.role?.slug === DRIVER_ROLE;

const saveSession = async (user, token) => {
  if (token) {
    await setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }
  await setItem(STORAGE_KEYS.USER, user);
  sessionStore.setUser(user);
};

const clearSession = async () => {
  await removeItem(STORAGE_KEYS.AUTH_TOKEN);
  await removeItem(STORAGE_KEYS.USER);
  sessionStore.clear();
};

/** The session `{ user }`; re-renders when it changes. */
export const useSession = () => useSyncExternalStore(sessionStore.subscribe, sessionStore.get);

/** The signed-in driver (`user` from /auth/login or /auth/me). */
export const useDriver = () => useSession().user;

/**
 * App start: with a saved token, checks it (GET /auth/me) and returns
 * 'MainTabs' for a driver account; otherwise – or when the token is no
 * longer valid – 'Login'.
 */
export const getInitialRoute = async () => {
  const token = await getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (!token) {
    return 'Login';
  }
  try {
    const response = await authService.me();
    const user = response.data?.data;
    if (isDriver(user)) {
      await saveSession(user);
      return 'MainTabs';
    }
  } catch (error) {
    if (error.response?.status !== 401) {
      // Server unreachable: keep the token, the driver can sign in again.
      return 'Login';
    }
  }
  await clearSession();
  return 'Login';
};

/**
 * Sign in (POST /auth/login): accepts driver accounts only, saves the
 * token + user and opens the main tabs (Home). Returns `[signIn, signingIn]`.
 */
export const useSignIn = () => {
  const navigation = useNavigation();
  const [signingIn, setSigningIn] = useState(false);

  const signIn = useCallback(
    async (email, password) => {
      const credentials = { email: email.trim(), password };
      if (!credentials.email || !credentials.password) {
        Alert.alert('Sign in', 'Enter your email address and password.');
        return;
      }

      setSigningIn(true);
      try {
        const response = await authService.login(credentials);
        const { token, user } = response.data?.data ?? {};

        // This app is for drivers only (customers and staff use their own apps).
        if (!isDriver(user)) {
          Alert.alert('Sign in', 'This account is not a driver account.');
          return;
        }

        await saveSession(user, token);
        navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
      } catch (error) {
        Alert.alert('Sign in failed', getErrorMessage(error));
      } finally {
        setSigningIn(false);
      }
    },
    [navigation],
  );

  return [signIn, signingIn];
};

/**
 * "Call dispatch": dials the company phone from the public settings
 * (GET /settings/public → general.company_phone).
 */
export const useCallDispatch = () =>
  useCallback(async () => {
    try {
      const response = await settingService.getPublic();
      const phone = response.data?.data?.general?.['general.company_phone']?.trim();
      if (!phone) {
        Alert.alert('Call dispatch', 'The dispatch number is not available yet. Contact VMG dispatch.');
        return;
      }
      await Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
    } catch (error) {
      // API errors come from axios; anything else is the phone failing to dial.
      Alert.alert('Call dispatch', error.isAxiosError ? getErrorMessage(error) : "Couldn't start the call.");
    }
  }, []);
