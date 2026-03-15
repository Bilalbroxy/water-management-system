import api from './api';

const getTanks = () => api.get('/tanks');
const updateTankLevel = (id, payload) => api.patch(`/tanks/${id}`, payload);

const getWaterQuality = () => api.get('/water/quality');
const getFlowData = () => api.get('/water/flow');

const getAlerts = () => api.get('/alerts');

export const waterService = {
    getTanks,
    updateTankLevel,
    getWaterQuality,
    getFlowData,
    getAlerts,
};
