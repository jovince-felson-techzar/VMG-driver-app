/**
 * Signed-in driver session (in memory).
 *
 *   user – from POST /auth/login or GET /auth/me (name, role, phone …)
 *
 * The token itself is kept in storage (STORAGE_KEYS.AUTH_TOKEN).
 * Every screen reads the driver from here, so it always shows the
 * account that is signed in – never another driver's data.
 */
const EMPTY_SESSION = { user: null };

const createSessionStore = () => {
  let session = EMPTY_SESSION;
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  return {
    get: () => session,
    setUser: user => {
      session = { user };
      notify();
    },
    clear: () => {
      session = EMPTY_SESSION;
      notify();
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const sessionStore = createSessionStore();
