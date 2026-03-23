import api from './api';

export const EspecialidadesService = {
  getVigentes: async () => {
    return api.get('/especialidades/vigentes');
  },
  
  getBySlug: async (slug: string) => {
    return api.get(`/especialidades/slug/${slug}`);
  },
  
  getAll: async () => {
    return api.get('/especialidades');
  }
};
