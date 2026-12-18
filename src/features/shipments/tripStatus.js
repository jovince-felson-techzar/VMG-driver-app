import { formatTime, formatWeekdayDateTime, plural, titleCase } from '../../utils/format';
import { DRIVER_REJECT_WINDOW_HOURS } from '../../constants/config';

/**
 * Trip statuses and trip (API) → view helpers.
 *
 * Keys are the backend booking statuses (GET /driver/trips).
 */
export const TRIP_STATUS = {
  ASSIGNED: { label: 'Awaiting your response', tone: 'orange' },
  ACCEPTED: { label: 'Accepted', tone: 'blue' },
  IN_TRANSIT: { label: 'In transit', tone: 'blue' },
  DELIVERED: { label: 'POD pending', tone: 'blue' },
  COMPLETED: { label: 'Completed', tone: 'blue' },
};

/** Unknown status (e.g. added later in the backend): its own name on a blue chip. */
export const getTripStatus = status =>
  TRIP_STATUS[status] ?? { label: titleCase(status), tone: 'blue' };

/** Trip that is being driven now: in transit first, then the next accepted one. */
export const CURRENT_TRIP_STATUSES = ['IN_TRANSIT', 'ACCEPTED'];

/** First pickup and last drop-off stops of a trip (API routes). */
const endStops = trip => {
  const routes = trip.routes ?? [];
  const lastRoute = routes[routes.length - 1];
  return {
    pickup: routes[0]?.pickups?.[0] ?? null,
    dropoff: lastRoute?.dropoffs?.[lastRoute.dropoffs.length - 1] ?? null,
  };
};

/** Next stop still to be completed (for "Navigate"). */
const nextStop = trip => {
  const stops = (trip.routes ?? []).flatMap(route => [...route.pickups, ...route.dropoffs]);
  return stops.find(stop => !stop.completedAt) ?? null;
};

/** Google Maps directions link to a stop: coordinates when known, else the address. */
const directionsUrl = stop => {
  if (!stop) {
    return null;
  }
  const destination =
    stop.latitude != null && stop.longitude != null
      ? `${stop.latitude},${stop.longitude}`
      : [stop.locationName, stop.address, titleCase(stop.city ?? ''), titleCase(stop.state ?? '')]
          .filter(Boolean)
          .join(', ');
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
};

/** "WXY 4821 · 10-ton lorry"; null when no truck is set on the trip. */
export const formatTruck = trip => {
  const truck = trip?.truck;
  const truckNo = truck?.truckNo ?? trip?.truckNo;
  if (!truckNo) {
    return null;
  }
  const size = truck?.capacityTonnes ? `${truck.capacityTonnes}-ton` : null;
  const type = truck?.type ? titleCase(truck.type).toLowerCase() : null;
  const description = [size, type].filter(Boolean).join(' ');
  return description ? `${truckNo} · ${description}` : truckNo;
};

/** Trip (API) → New trip banner text: "TRP-24032 · Taiping → Shah Alam". */
export const toTripRequest = trip =>
  [trip.bookingCode, [trip.from?.city, trip.to?.city].filter(Boolean).map(titleCase).join(' → ')]
    .filter(Boolean)
    .join(' · ');

/** Trip (API) → Current trip card data. */
export const toCurrentTrip = trip => {
  const { pickup, dropoff } = endStops(trip);
  return {
    id: trip.id,
    title: [trip.bookingCode, trip.customer?.displayName?.trim()].filter(Boolean).join(' · '),
    status: trip.status,
    from: {
      place: trip.from?.title,
      detail: pickup?.completedAt ? `Picked up ${formatTime(pickup.completedAt)}` : trip.from?.subtitle,
    },
    to: {
      place: trip.to?.title,
      detail: dropoff?.completedAt ? `Delivered ${formatTime(dropoff.completedAt)}` : trip.to?.subtitle,
    },
    navigateUrl: directionsUrl(nextStop(trip)),
  };
};

/** Trip (API) → New trip request screen data. */
export const toTripRequestDetail = trip => {
  const { pickup, dropoff } = endStops(trip);
  const placeName = stop => stop?.locationName || stop?.address;
  return {
    id: trip.id,
    code: trip.bookingCode,
    status: trip.status,
    customerName: trip.customer?.displayName?.trim(),
    from: {
      place: placeName(pickup) ?? trip.from?.title,
      detail: [trip.from?.title, formatWeekdayDateTime(trip.loadingAt)].filter(Boolean).join(' · '),
    },
    to: {
      place: placeName(dropoff) ?? trip.to?.title,
      detail: trip.to?.title,
    },
    // Load details; rows without a value are left out.
    details: [
      { label: 'Estimated tonnage', value: trip.load?.tonnage != null ? `${trip.load.tonnage} tonnes` : null },
      { label: 'Goods type', value: trip.load?.goodsType ? titleCase(trip.load.goodsType) : null },
      { label: 'Manpower', value: trip.load?.manpower ? plural(trip.load.manpower, 'worker') : null },
      { label: 'Truck', value: trip.truck?.truckNo ?? trip.truckNo },
      { label: 'Trip type', value: trip.tripTypeLabel },
    ].filter(row => row.value),
    note: trip.notes?.trim() || null,
  };
};

/**
 * Reject window of an assigned trip: the driver may reject until
 * DRIVER_REJECT_WINDOW_HOURS after assignment.
 *
 * @returns {{ deadline: Date, minutesLeft: number, progress: number }|null}
 *   progress: share of the window still left (1 → 0); null without an assignment time.
 */
export const getRejectWindow = (trip, now = Date.now()) => {
  const assignedAt = trip?.dates?.assignedAt;
  if (!assignedAt) {
    return null;
  }
  const windowMs = DRIVER_REJECT_WINDOW_HOURS * 3600000;
  const deadline = new Date(new Date(assignedAt).getTime() + windowMs);
  const leftMs = Math.max(deadline.getTime() - now, 0);
  return {
    deadline,
    minutesLeft: Math.ceil(leftMs / 60000),
    progress: leftMs / windowMs,
  };
};
