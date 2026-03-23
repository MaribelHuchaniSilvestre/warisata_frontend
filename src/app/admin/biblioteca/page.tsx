"use client"

import React, { useState, useEffect } from "react"
import { BookOpen, Plus, Pencil, Trash2, X, Search, FileText, Download } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function BibliotecaAdminPage() {
  const [documentos, setDocumentos] = useState<any[]>([])
  const [categorias, setCategorias] = useState<any[]>([])
  const [especialidades, setEspecialidades] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    autor: "",
    anio: new Date().getFullYear(),
    categoriaId: "",
    especialidadId: "",
    archivoUrl: "",
    publicado: true
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [docRes, catRes, espRes] = await Promise.all([
        api.get('/biblioteca/admin/documentos').catch(() => api.get('/biblioteca/documentos')),
        api.get('/biblioteca/categorias'),
        api.get('/especialidades')
      ])
      
      setDocumentos(Array.isArray(docRes) ? docRes : docRes.data || [])
      setCategorias(Array.isArray(catRes) ? catRes : catRes.data || [])
      setEspecialidades(Array.isArray(espRes) ? espRes : espRes.data || [])
    } catch (error) {
      console.error("Error fetching biblioteca data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        titulo: item.titulo,
        descripcion: item.descripcion || "",
        autor: item.autor || "",
        anio: item.anio || new Date().getFullYear(),
        categoriaId: item.categoriaId || "",
        especialidadId: item.especialidadId || "",
        archivoUrl: item.archivoUrl || "",
        publicado: item.publicado
      })
    } else {
      setEditingItem(null)
      setFormData({ 
        titulo: "", descripcion: "", autor: "", 
        anio: new Date().getFullYear(), categoriaId: categorias.length > 0 ? categorias[0].id : "", 
        especialidadId: "", archivoUrl: "", publicado: true 
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
        const payload = {
            ...formData,
            anio: Number(formData.anio),
            especialidadId: formData.especialidadId === "" ? null : formData.especialidadId
        }
      if (editingItem) {
        await api.patch(`/biblioteca/documentos/${editingItem.id}`, payload)
      } else {
        await api.post('/biblioteca/documentos', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving doc:", error)
      alert("Error al guardar. Verifique los campos.")
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Eliminar este documento del repositorio?")) {
      try {
        await api.delete(`/biblioteca/documentos/${id}`)
        fetchData()
      } catch (error) {
        alert("Ocurrió un error al eliminar.")
      }
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight uppercase text-slate-900 dark:text-white flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            Biblioteca Virtual
          </h2>
          <p className="text-slate-500 font-medium">Administra el repositorio académico de PDFs.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
          <Plus className="h-4 w-4 mr-2" />
          Subir Documento
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Documento</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Categoría</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Año</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Estado</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium animate-pulse">Cargando repositorio...</td>
                </tr>
              ) : documentos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">El repositorio está vacío.</td>
                </tr>
              ) : (
                documentos.map(doc => (
                  <tr key={doc.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500 rounded-lg shrink-0 mt-1">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white leading-tight mb-1">{doc.titulo}</p>
                          <p className="text-xs text-slate-500 font-medium">{doc.autor || 'Sin autor'} • {doc.descargas} descargas</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                        {doc.categoria?.nombre || 'General'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-600 dark:text-slate-400">
                      {doc.anio}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest ${doc.publicado ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'}`}>
                        {doc.publicado ? 'Público' : 'Oculto'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a href={doc.archivoUrl} target="_blank" rel="noreferrer" className="h-8 w-8 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <Download className="h-4 w-4" />
                        </a>
                        <Button variant="ghost" size="icon" onClick={() => handleOpenModal(doc)} className="h-8 w-8 text-blue-500 bg-blue-50 dark:bg-blue-500/10 rounded-lg">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(doc.id)} className="h-8 w-8 text-red-500 bg-red-50 dark:bg-red-500/10 rounded-lg">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white">
                {editingItem ? "Editar Documento" : "Subir Documento PDF"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Título del Documento</label>
                  <input required value={formData.titulo} onChange={e => setFormData({...formData, titulo: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Autor(es)</label>
                  <input value={formData.autor} onChange={e => setFormData({...formData, autor: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Año de Publicación</label>
                  <input type="number" required value={formData.anio} onChange={e => setFormData({...formData, anio: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Categoría</label>
                  <select required value={formData.categoriaId} onChange={e => setFormData({...formData, categoriaId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium">
                    <option value="" disabled>Seleccione...</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Especialidad Vínculada</label>
                  <select value={formData.especialidadId} onChange={e => setFormData({...formData, especialidadId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium text-slate-500">
                    <option value="">-- General (Ninguna) --</option>
                    {especialidades.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">URL del PDF</label>
                  <input type="url" required value={formData.archivoUrl} onChange={e => setFormData({...formData, archivoUrl: e.target.value})} placeholder="https://mi-dominio.com/archivos/tesis.pdf" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción Corta</label>
                  <textarea rows={3} value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-none" />
                </div>
                
                <div className="col-span-2 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={formData.publicado} onChange={e => setFormData({...formData, publicado: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/50" />
                    <span className="text-sm font-bold uppercase tracking-widest">Visible en el Repositorio Público</span>
                  </label>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 mt-6">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl font-bold uppercase">Cancelar</Button>
                <Button type="submit" className="rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-primary/30">Subir al Repositorio</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
