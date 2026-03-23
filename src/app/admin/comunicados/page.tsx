"use client"

import React, { useState, useEffect } from "react"
import { MessageSquare, Plus, Pencil, Trash2, Globe, Star, X, Search, Image as ImageIcon } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function ComunicadosAdminPage() {
  const [comunicados, setComunicados] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    titulo: "",
    resumen: "",
    contenido: "",
    imagenUrl: "",
    publicado: false,
    destacado: false,
    fechaPublicacion: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.get('/comunicados/admin/all') // assuming admin endpoint for all, or fallback to /comunicados
      setComunicados(Array.isArray(res) ? res : res.data || [])
    } catch (error: any) {
      if (error.response?.status === 404) {
         try {
           const resFallback = await api.get('/comunicados')
           setComunicados(Array.isArray(resFallback) ? resFallback : resFallback.data || [])
         } catch(e) { console.error(e) }
      } else {
        console.error("Error fetching comunicados:", error)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        titulo: item.titulo,
        resumen: item.resumen,
        contenido: item.contenido,
        imagenUrl: item.imagenUrl || "",
        publicado: item.publicado,
        destacado: item.destacado,
        fechaPublicacion: item.fechaPublicacion ? new Date(item.fechaPublicacion).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
      })
    } else {
      setEditingItem(null)
      setFormData({ 
        titulo: "", resumen: "", contenido: "", imagenUrl: "", 
        publicado: false, destacado: false, fechaPublicacion: new Date().toISOString().split('T')[0] 
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        fechaPublicacion: new Date(formData.fechaPublicacion).toISOString()
      }
      
      if (editingItem) {
        await api.patch(`/comunicados/${editingItem.id}`, payload)
      } else {
        await api.post('/comunicados', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving comunicado:", error)
      alert("Error al guardar el comunicado. Verifica los campos requeridos.")
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Eliminar este comunicado permanentemente?")) {
      try {
        await api.delete(`/comunicados/${id}`)
        fetchData()
      } catch (error) {
        alert("Ocurrió un error al eliminar.")
      }
    }
  }

  const toggleStatus = async (id: string, field: 'publicado' | 'destacado', currentValue: boolean) => {
    try {
      await api.patch(`/comunicados/${id}`, { [field]: !currentValue })
      fetchData()
    } catch (error) {
      console.error("Error toggling status:", error)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight uppercase text-slate-900 dark:text-white flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-primary" />
            Comunicados / Noticias
          </h2>
          <p className="text-slate-500 font-medium">Publica información que aparecerá en el inicio de la web.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Comunicado
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-slate-500 font-medium col-span-full">Cargando noticias...</p>
        ) : comunicados.length === 0 ? (
          <p className="text-slate-500 font-medium col-span-full p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
            No has publicado ningún comunicado todavía.
          </p>
        ) : (
          comunicados.map(item => (
            <div key={item.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group relative flex flex-col hover:shadow-lg transition-all duration-300 hover:border-primary/30">
              
              <div className="h-40 bg-slate-100 dark:bg-slate-800 relative w-full overflow-hidden">
                {item.imagenUrl ? (
                  <img src={item.imagenUrl} alt={item.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon className="h-10 w-10 opacity-50 mb-2" />
                    <span className="text-xs font-bold uppercase tracking-widest opacity-50">Sin Portada</span>
                  </div>
                )}
                
                {/* Badges Overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <button onClick={() => toggleStatus(item.id, 'destacado', item.destacado)} className={`inline-flex items-center px-2 py-1 rounded bg-black/50 backdrop-blur text-[10px] font-black uppercase tracking-widest border border-white/10 transition-colors ${item.destacado ? 'text-yellow-400 border-yellow-400/50 shadow-[0_0_10px_rgba(250,204,21,0.5)]' : 'text-white/70 hover:text-white'}`}>
                    <Star className="h-3 w-3 mr-1" fill={item.destacado ? "currentColor" : "none"} /> Destacado
                  </button>
                  <button onClick={() => toggleStatus(item.id, 'publicado', item.publicado)} className={`inline-flex items-center px-2 py-1 rounded bg-black/50 backdrop-blur text-[10px] font-black uppercase tracking-widest border border-white/10 transition-colors ${item.publicado ? 'text-emerald-400 border-emerald-400/50 shadow-[0_0_10px_rgba(52,211,153,0.5)]' : 'text-white/70 hover:text-white'}`}>
                    <Globe className="h-3 w-3 mr-1" /> {item.publicado ? "Público" : "Oculto"}
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">
                  {new Date(item.fechaPublicacion).toLocaleDateString()}
                </p>
                <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2 line-clamp-2" title={item.titulo}>{item.titulo}</h4>
                <p className="text-sm text-slate-500 line-clamp-2 flex-1">{item.resumen}</p>
                
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <span className="text-xs font-bold uppercase text-slate-400 tracking-widest">
                    ID: {item.id?.substring(0,6)}
                  </span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleOpenModal(item)} className="h-8 w-8 p-0 text-blue-500 rounded-lg bg-blue-50 dark:bg-blue-500/10">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="h-8 w-8 p-0 text-red-500 rounded-lg bg-red-50 dark:bg-red-500/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                {editingItem ? "Editar Comunicado" : "Redactar Comunicado"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Column */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Título Principal</label>
                    <input required value={formData.titulo} onChange={e => setFormData({...formData, titulo: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-lg font-bold shadow-inner decoration-slate-900" placeholder="Título que llame la atención..." />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Resumen (Subtítulo)</label>
                    <textarea required rows={3} value={formData.resumen} onChange={e => setFormData({...formData, resumen: e.target.value})} className="w-full left-0 px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-none shadow-inner" placeholder="Una o dos líneas descriptivas..." />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Fecha Visible</label>
                    <input type="date" required value={formData.fechaPublicacion} onChange={e => setFormData({...formData, fechaPublicacion: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">URL Portada de Imagen (Opcional)</label>
                    <input type="url" value={formData.imagenUrl} onChange={e => setFormData({...formData, imagenUrl: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium italic text-blue-500" placeholder="https://..." />
                  </div>

                  <div className="flex gap-4 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={formData.publicado} onChange={e => setFormData({...formData, publicado: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/50" />
                      <span className="text-sm font-bold uppercase tracking-widest">Publicar Visible</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer border-l pl-4 border-slate-200 dark:border-slate-800">
                      <input type="checkbox" checked={formData.destacado} onChange={e => setFormData({...formData, destacado: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-yellow-500 focus:ring-yellow-500/50" />
                      <span className="text-sm font-bold uppercase tracking-widest text-yellow-600 dark:text-yellow-500">Destacar Incio</span>
                    </label>
                  </div>
                </div>

                {/* Right Column (Content) */}
                <div className="space-y-2 h-full flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex justify-between">
                    <span>Contenido Extenso</span>
                    <span className="text-slate-400 lowercase normal-case opacity-50">Soporta HTML básico</span>
                  </label>
                  <textarea required value={formData.contenido} onChange={e => setFormData({...formData, contenido: e.target.value})} className="w-full flex-1 min-h-[300px] p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono leading-relaxed shadow-inner" placeholder="Escribe aquí el contenido detallado de la noticia..." />
                </div>
                
              </div>
              
              <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 sticky bottom-0 bg-white dark:bg-slate-900 pb-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl font-bold uppercase h-12 px-8">Cancelar</Button>
                <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest h-12 px-8 shadow-xl shadow-primary/40 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-105 transition-transform">
                  Guardar Noticia
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
