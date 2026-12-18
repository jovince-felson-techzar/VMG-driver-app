import { useCallback, useEffect, useState } from 'react';
import { shipmentService } from '../../services';

// How often time-based text ("Respond within …") is refreshed.
const CLOCK_TICK_MS = 30000;

/**
 * One trip of the signed-in driver (GET /driver/trips/:id).
 *
 * @returns {{ trip: object|null, error: Error|null, reload: Function }}
 */
export const useTrip = id => {
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    try {
      const response = await shipmentService.getById(id);
      setTrip(response.data?.data ?? null);
      setError(null);
    } catch (loadError) {
      setError(loadError);
    }
  }, [id]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { trip, error, reload };
};

/** Current time, refreshed every 30 s (for countdowns). */
export const useNow = () => {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), CLOCK_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return now;
};

/**
 * Accept a trip (POST /driver/trips/:id/accept).
 * Returns `[accept, accepting]`; `accept()` resolves to the updated trip.
 */
export const useAcceptTrip = id => {
  const [accepting, setAccepting] = useState(false);

  const accept = useCallback(async () => {
    setAccepting(true);
    try {
      const response = await shipmentService.accept(id);
      return response.data?.data ?? null;
    } finally {
      setAccepting(false);
    }
  }, [id]);

  return [accept, accepting];
};

/**
 * Reject a trip with a reason (POST /driver/trips/:id/decline).
 * The trip goes back to the planner. Returns `[reject, rejecting]`.
 */
export const useRejectTrip = id => {
  const [rejecting, setRejecting] = useState(false);

  const reject = useCallback(
    async reason => {
      setRejecting(true);
      try {
        await shipmentService.decline(id, reason);
      } finally {
        setRejecting(false);
      }
    },
    [id],
  );

  return [reject, rejecting];
};
