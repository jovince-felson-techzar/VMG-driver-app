import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { shipmentService } from '../../services';
import { CURRENT_TRIP_STATUSES } from '../shipments/tripStatus';
import { isThisMonth } from '../../utils/format';

// Trips loaded to count "Trips this month" (the API allows up to 100 per page).
const MONTH_TRIPS_LIMIT = 100;

const listOf = response => ({
  items: response.data?.data ?? [],
  total: response.data?.meta?.total ?? 0,
});

/**
 * Home data of the signed-in driver, from GET /driver/trips
 * (only the driver's own trips; cancelled / rejected ones are left out):
 *
 *   newTrip        – oldest trip waiting for the driver to accept (ASSIGNED)
 *   newTripCount   – how many trips are waiting
 *   currentTrip    – trip in transit, else the next accepted one
 *   tripsThisMonth – trips with a loading date in the current month
 *   podPending     – delivered trips still waiting for the POD
 *
 * Reloaded each time Home comes into view.
 *
 * @returns {{ home: object|null, error: Error|null, reload: Function }}
 */
export const useDriverHome = () => {
  const [home, setHome] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    try {
      const [assigned, current, delivered, recent] = await Promise.all([
        shipmentService.getAll({ status: 'ASSIGNED', sortBy: 'loadingAt', sortOrder: 'asc', limit: 1 }),
        shipmentService.getAll({
          status: CURRENT_TRIP_STATUSES.join(','),
          sortBy: 'loadingAt',
          sortOrder: 'asc',
        }),
        shipmentService.getAll({ status: 'DELIVERED', limit: 1 }),
        shipmentService.getAll({ sortBy: 'loadingAt', sortOrder: 'desc', limit: MONTH_TRIPS_LIMIT }),
      ]);

      const newTrips = listOf(assigned);
      const currentTrips = listOf(current).items;
      // In transit first, then the next one to load (list is sorted by loading time).
      const currentTrip =
        currentTrips.find(trip => trip.status === 'IN_TRANSIT') ?? currentTrips[0] ?? null;

      setHome({
        newTrip: newTrips.items[0] ?? null,
        newTripCount: newTrips.total,
        currentTrip,
        tripsThisMonth: listOf(recent).items.filter(trip => isThisMonth(trip.loadingAt)).length,
        podPending: listOf(delivered).total,
      });
      setError(null);
    } catch (loadError) {
      setError(loadError);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  return { home, error, reload };
};
