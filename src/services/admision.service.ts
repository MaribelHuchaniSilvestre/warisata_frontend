import api from './api';

export const AdmisionService = {
  getVigente: async () => {
    return api.get('/convocatorias/actual');
  },
  
  getHistorial: async () => {
    return api.get('/convocatorias/publicas');
  }
};
