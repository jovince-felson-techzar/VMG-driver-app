import axiosInstance from '../api/axiosInstance';

const settingService = {
  /** Public company settings, grouped: `{ general: { 'general.company_phone': … } }`. */
  getPublic: () => axiosInstance.get('/settings/public'),
};

export default settingService;
