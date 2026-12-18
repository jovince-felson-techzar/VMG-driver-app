/**
 * VMG-BACKEND base URL.
 *   Real phone (same Wi-Fi as the laptop): http://<laptop Wi-Fi IP>:5000/api
 *     – find the IP with `ipconfig` (IPv4 Address under Wi-Fi); it can change
 *       when you reconnect to Wi-Fi.
 *   Android emulator: http://10.0.2.2:5000/api
 *   Production: the server's https:// URL
 */
export const API_BASE_URL = 'http://192.168.1.51:5000/api';

export const API_TIMEOUT = 15000;

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@driver-app/auth_token',
  USER: '@driver-app/user',
};

/**
 * Hours after assignment in which a driver may reject a trip.
 * Same value as the VMG-BACKEND setting `trip.driver_reject_window_hours`
 * (drivers can't read that setting; the backend still enforces its own value).
 */
export const DRIVER_REJECT_WINDOW_HOURS = 3;

/** Role slug of driver logins (VMG-BACKEND ROLE_SLUGS.DRIVER). */
export const DRIVER_ROLE = 'driver';
