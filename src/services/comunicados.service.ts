import api from './api';

export const ComunicadosService = {
  getAllPublic: async () => {
    return api.get('/comunicados/publicos');
  },
  
  getDestacados: async () => {
    return api.get('/comunicados/destacados');
  },
  
  getBySlug: async (slug: string) => {
    return api.get(`/comunicados/slug/${slug}`);
  }
};
