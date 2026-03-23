import api from './api';

export interface BibliotecaFilter {
  query?: string;
  categoriaId?: string;
  anio?: number;
  especialidadId?: string;
}

export const BibliotecaService = {
  search: async (filter: BibliotecaFilter) => {
    return api.get('/biblioteca/buscar', { params: filter });
  },
  
  getCategorias: async () => {
    return api.get('/biblioteca/categorias');
  },
  
  getDocumentoById: async (id: string) => {
    return api.get(`/biblioteca/documento/${id}`);
  }
};
