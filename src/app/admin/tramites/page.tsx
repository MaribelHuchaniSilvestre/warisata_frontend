"use client"

import React, { useState, useEffect } from "react"
import { FileText, Plus, Pencil, Trash2, X, ListOrdered, DollarSign } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function TramitesAdminPage() {
  const [tramites, setTramites] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    costo: "0",
    duracionEstimada: "",
    activo: true,
    orden: 0
  })

  // We are not adding Pasos manager here for brevity, but could be added later
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.get('/tramites')
      setTramites(Array.isArray(res) ? res : res.data || [])
    } catch (error) {
      console.error("Error fetching tramites:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        nombre: item.nombre,
        descripcion: item.descripcion || "",
        costo: item.costo?.toString() || "0",
        duracionEstimada: item.duracionEstimada || "",
        activo: item.activo,
        orden: item.orden || 0
      })
    } else {
      setEditingItem(null)
      setFormData({ 
        nombre: "", descripcion: "", costo: "0", 
        duracionEstimada: "", activo: true, orden: tramites.length 
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        costo: Number(formData.costo),
        orden: Number(formData.orden)
      }
      if (editingItem) {
        await api.patch(`/tramites/${editingItem.id}`, payload)
      } else {
        await api.post('/tramites', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving tramite:", error)
      alert("Error al guardar.")
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Eliminar este trámite permanentemente?")) {
      try {
        await api.delete(`/tramites/${id}`)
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
            <FileText className="h-8 w-8 text-primary" />
            Trámites Institucionales
          </h2>
          <p className="text-slate-500 font-medium">Administra los servicios brindados a estudiantes.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Trámite
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Servicio</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Costo Bs</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Duración Est.</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Estado</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-500 animate-pulse">Cargando trámites...</td></tr>
            ) : tramites.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-500">No hay trámites registrados.</td></tr>
            ) : (
              tramites.map(item => (
                <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900 dark:text-white mb-1">{item.nombre}</p>
                    <p className="text-xs text-slate-500 font-medium line-clamp-1">{item.descripcion}</p>
                  </td>
                  <td className="px-6 py-4 font-black text-rose-600 dark:text-rose-400">
                    Bs. {Number(item.costo).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {item.duracionEstimada || 'Depende del caso'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest ${item.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {item.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <Button variant="ghost" size="icon" onClick={() => handleOpenModal(item)} className="h-8 w-8 text-blue-500 bg-blue-50 dark:bg-blue-500/10 rounded-lg">
                        <Pencil className="h-4 w-4" />
                       </Button>
                       <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="h-8 w-8 text-red-500 bg-red-50 dark:bg-red-500/10 rounded-lg">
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

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white">
                {editingItem ? "Editar Trámite" : "Registrar Trámite"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre del Trámite</label>
                <input required value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Costo (Bs)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input type="number" step="0.5" required value={formData.costo} onChange={e => setFormData({...formData, costo: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-black text-rose-600" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Duración Estimada</label>
                  <input value={formData.duracionEstimada} onChange={e => setFormData({...formData, duracionEstimada: e.target.value})} placeholder="Ej. 24 a 48 hrs" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción Requisitos Básicos</label>
                <textarea rows={3} required value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-none" />
              </div>
              <div className="pt-2 flex justify-between items-center">
                 <label className="flex items-center gap-3 cursor-pointer">
                   <input type="checkbox" checked={formData.activo} onChange={e => setFormData({...formData, activo: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/50" />
                   <span className="text-sm font-bold uppercase tracking-widest">Servicio Activo</span>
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
