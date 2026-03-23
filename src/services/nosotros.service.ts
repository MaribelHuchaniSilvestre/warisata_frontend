import api from './api';

export const NosotrosService = {
  getConfiguracion: async (clave: string) => {
    return api.get(`/configuracion/publica/${clave}`);
  },
  
  getVarios: async (claves: string[]) => {
    return api.get('/configuracion/varias', { params: { claves: claves.join(',') } });
  },
  
  getPersonal: async () => {
    return api.get('/personal/publico');
  }
};
