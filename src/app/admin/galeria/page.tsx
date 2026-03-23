"use client"

import React, { useState, useEffect } from "react"
import { Image as ImageIcon, Plus, Pencil, Trash2, Eye, X } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function GaleriaAdminPage() {
  const [galerias, setGalerias] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    fecha: new Date().toISOString().split('T')[0],
    portadaUrl: "",
    publicada: true
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.get('/galeria').catch(() => api.get('/galerias'))
      setGalerias(Array.isArray(res) ? res : res.data || [])
    } catch (error) {
      console.error("Error fetching galeria:", error)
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
        fecha: item.fecha ? new Date(item.fecha).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        portadaUrl: item.portadaUrl || "",
        publicada: item.publicada
      })
    } else {
      setEditingItem(null)
      setFormData({ 
        titulo: "", descripcion: "", fecha: new Date().toISOString().split('T')[0], 
        portadaUrl: "", publicada: true 
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        fecha: new Date(formData.fecha).toISOString()
      }
      if (editingItem) {
        await api.patch(`/galeria/${editingItem.id}`, payload)
      } else {
        await api.post('/galeria', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving galeria:", error)
      alert("Error al guardar la galería.")
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Eliminar este álbum y todas sus imágenes permanentemente?")) {
      try {
        await api.delete(`/galeria/${id}`)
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
            <ImageIcon className="h-8 w-8 text-primary" />
            Galería Institucional
          </h2>
          <p className="text-slate-500 font-medium">Administra los álbumes de fotos de los eventos.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Álbum
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <p className="text-slate-500 font-medium col-span-full">Cargando la galería...</p>
        ) : galerias.length === 0 ? (
          <p className="text-slate-500 font-medium col-span-full p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
            No hay álbumes en la galería. Crea uno nuevo.
          </p>
        ) : (
          galerias.map(item => (
            <div key={item.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group relative">
              <div className="h-48 bg-slate-100 dark:bg-slate-800 relative w-full overflow-hidden">
                {item.portadaUrl ? (
                  <img src={item.portadaUrl} alt={item.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <ImageIcon className="h-10 w-10 opacity-50" />
                  </div>
                )}
                {!item.publicada && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-[10px] font-black uppercase tracking-widest text-white">
                    Oculto
                  </div>
                )}
              </div>
              
              <div className="p-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-1 truncate">{item.titulo}</h4>
                  <p className="text-xs text-slate-500">{new Date(item.fecha).toLocaleDateString()}</p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={() => handleOpenModal(item)} className="h-8 w-8 p-0 text-blue-500 bg-blue-50 dark:bg-blue-500/10 rounded-lg">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="h-8 w-8 p-0 text-red-500 bg-red-50 dark:bg-red-500/10 rounded-lg">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white">
                {editingItem ? "Editar Álbum" : "Crear Álbum"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
               <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Título del Álbum</label>
                 <input required value={formData.titulo} onChange={e => setFormData({...formData, titulo: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Fecha del Evento</label>
                 <input type="date" required value={formData.fecha} onChange={e => setFormData({...formData, fecha: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">URL Foto Principal</label>
                 <input type="url" value={formData.portadaUrl} onChange={e => setFormData({...formData, portadaUrl: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium italic text-blue-500" placeholder="https://..." />
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción (Opcional)</label>
                 <textarea rows={2} value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-none" />
               </div>
               <div className="pt-2">
                 <label className="flex items-center gap-3 cursor-pointer">
                   <input type="checkbox" checked={formData.publicada} onChange={e => setFormData({...formData, publicada: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-primary" />
                   <span className="text-sm font-bold uppercase tracking-widest">Publicar Álbum</span>
                 </label>
               </div>
               <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 mt-4">
                 <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl font-bold uppercase">Cancelar</Button>
                 <Button type="submit" className="rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-primary/30">Guardar</Button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
