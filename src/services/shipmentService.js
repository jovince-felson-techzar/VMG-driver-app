import axiosInstance from '../api/axiosInstance';

/** Trips assigned to the signed-in driver (VMG-BACKEND /driver/trips). */
const shipmentService = {
  /**
   * Trips list. params: { page, limit, sortBy, sortOrder,
   *   group: 'active'|'completed', status: 'ASSIGNED,IN_TRANSIT,…' }
   */
  getAll: params => axiosInstance.get('/driver/trips', { params }),
  getById: id => axiosInstance.get(`/driver/trips/${id}`),
  accept: id => axiosInstance.post(`/driver/trips/${id}/accept`),
  /** Reject an assigned / accepted trip; `reason` is required (3–500 characters). */
  decline: (id, reason) => axiosInstance.post(`/driver/trips/${id}/decline`, { reason }),
};

export default shipmentService;
