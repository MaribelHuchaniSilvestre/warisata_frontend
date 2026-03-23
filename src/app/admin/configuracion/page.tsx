"use client"

import React, { useState, useEffect } from "react"
import { Settings, Plus, Pencil, Trash2, X, Text, Link2, Info } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function ConfiguracionAdminPage() {
  const [configs, setConfigs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    clave: "",
    valor: "",
    tipo: "TEXTO",
    descripcion: ""
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.get('/configuracion').catch(() => [])
      setConfigs(Array.isArray(res) ? res : res.data || [])
    } catch (error) {
       console.error("Error fetching configuracion:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        clave: item.clave,
        valor: item.valor,
        tipo: item.tipo,
        descripcion: item.descripcion || ""
      })
    } else {
      setEditingItem(null)
      setFormData({ 
        clave: "", valor: "", tipo: "TEXTO", descripcion: "" 
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingItem) {
        await api.patch(`/configuracion/${editingItem.id}`, formData)
      } else {
        await api.post('/configuracion', formData)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving config:", error)
      alert("Error al guardar la configuración.")
    }
  }

  const handleDelete = async (id: string) => {
     if (confirm("¿Eliminar este parámetro permanentemente? Puede romper la presentación pública.")) {
      try {
        await api.delete(`/configuracion/${id}`)
        fetchData()
      } catch (error) {
         alert("Ocurrió un error al eliminar.")
      }
    }
  }

  const getTypeIcon = (tipo: string) => {
    switch (tipo) {
      case 'URL': return <Link2 className="h-4 w-4" />
      case 'IMAGEN': return <Info className="h-4 w-4 text-purple-500" />
      case 'HTML': return <Text className="h-4 w-4 text-emerald-500" />
      default: return <Text className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight uppercase text-slate-900 dark:text-white flex items-center gap-3">
            <Settings className="h-8 w-8 text-primary" />
            Configuración del Sitio
          </h2>
          <p className="text-slate-500 font-medium">Textos dinámicos, enlaces y metadatos de la página.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Variable
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Clave Interna</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Valor Almacenado</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Tipo</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
             {loading ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500 animate-pulse">Cargando...</td></tr>
             ) : configs.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">No hay configuraciones.</td></tr>
             ) : (
                configs.map(item => (
                  <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white font-mono break-all">{item.clave}</p>
                      <p className="text-xs text-slate-500 font-medium line-clamp-1">{item.descripcion}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 max-w-sm truncate whitespace-nowrap">
                      {item.tipo === 'IMAGEN' || item.tipo === 'URL' ? (
                          <a href={item.valor} target="_blank" rel="noreferrer" className="text-primary hover:underline">{item.valor}</a>
                      ) : (
                          item.valor
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-[10px] font-black uppercase tracking-widest">
                        {getTypeIcon(item.tipo)} {item.tipo}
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
                {editingItem ? "Editar Variable" : "Crear Variable"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Clave Única (ej. 'mision', 'telefono')</label>
                <input required value={formData.clave} onChange={e => setFormData({...formData, clave: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold font-mono text-primary" disabled={!!editingItem} />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Tipo de Dato</label>
                <select required value={formData.tipo} onChange={e => setFormData({...formData, tipo: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium">
                  <option value="TEXTO">Texto Plano</option>
                  <option value="HTML">Contenido HTML</option>
                  <option value="URL">Enlace / URL</option>
                  <option value="IMAGEN">URL de Imagen</option>
                  <option value="JSON">Objeto JSON</option>
                </select>
              </div>

              <div className="space-y-1.5 flex-1">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Valor</label>
                 {formData.tipo === 'TEXTO' || formData.tipo === 'HTML' || formData.tipo === 'JSON' ? (
                   <textarea required rows={5} value={formData.valor} onChange={e => setFormData({...formData, valor: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-y" />
                 ) : (
                   <input required value={formData.valor} onChange={e => setFormData({...formData, valor: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
                 )}
              </div>

              <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción Referencial</label>
                 <input value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} placeholder="Para qué sirve esta variable" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" />
              </div>
              
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 mt-4">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl font-bold uppercase">Cancelar</Button>
                <Button type="submit" className="rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-primary/30 text-white">Guardar Setup</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
