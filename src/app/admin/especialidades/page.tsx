"use client"

import React, { useState, useEffect } from "react"
import { GraduationCap, Plus, Pencil, Trash2, CalendarCheck, FileBadge2, AlertCircle, X, Search } from "lucide-react"
import api from "@/services/api"
import { Button } from "@/components/ui/button"

export default function EspecialidadesAdminPage() {
  const [activeTab, setActiveTab] = useState<'catalogo' | 'activaciones'>('catalogo')
  const [especialidades, setEspecialidades] = useState<any[]>([])
  const [activaciones, setActivaciones] = useState<any[]>([])
  const [convocatorias, setConvocatorias] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Modals state
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false)
  const [isActivationModalOpen, setIsActivationModalOpen] = useState(false)
  const [editingEspecialidad, setEditingEspecialidad] = useState<any>(null)
  
  // Forms
  const [especialidadForm, setEspecialidadForm] = useState({
    nombre: "",
    slug: "",
    descripcion: "",
    color: "#4F46E5",
    icono: "BookOpen"
  })

  const [activacionForm, setActivacionForm] = useState({
    especialidadId: "",
    convocatoriaId: "",
    notas: ""
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [espRes, actRes, convRes] = await Promise.all([
        api.get('/especialidades'),
        api.get('/especialidades/activaciones'),
        api.get('/convocatorias')
      ])
      
      setEspecialidades(Array.isArray(espRes) ? espRes : espRes.data || [])
      setActivaciones(Array.isArray(actRes) ? actRes : actRes.data || [])
      setConvocatorias(Array.isArray(convRes) ? convRes : convRes.data || [])
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  // --- CATALOGO (Especialidades Maestro) ---
  const handleOpenCatalogModal = (esp: any = null) => {
    if (esp) {
      setEditingEspecialidad(esp)
      setEspecialidadForm({
        nombre: esp.nombre,
        slug: esp.slug,
        descripcion: esp.descripcion,
        color: esp.color || "#4F46E5",
        icono: esp.icono || "BookOpen"
      })
    } else {
      setEditingEspecialidad(null)
      setEspecialidadForm({ nombre: "", slug: "", descripcion: "", color: "#4F46E5", icono: "BookOpen" })
    }
    setIsCatalogModalOpen(true)
  }

  const handleSaveEspecialidad = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingEspecialidad) {
        await api.patch(`/especialidades/${editingEspecialidad.id}`, especialidadForm)
      } else {
        await api.post('/especialidades', especialidadForm)
      }
      setIsCatalogModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving especialidad:", error)
      alert("Error al guardar la especialidad. Verifique el nombre o slug (únicos).")
    }
  }

  const handleDeleteEspecialidad = async (id: string) => {
    if (confirm("Al eliminar el registro maestro, se perderán todas las referencias. ¿Está seguro?")) {
      try {
        await api.delete(`/especialidades/${id}`)
        fetchData()
      } catch (error) {
        alert("Ocurrió un error. Posiblemente hay activaciones o documentos vinculados.")
      }
    }
  }

  // --- ACTIVACIONES ---
  const handleOpenActivationModal = () => {
    setActivacionForm({ especialidadId: "", convocatoriaId: "", notas: "" })
    setIsActivationModalOpen(true)
  }

  const handleSaveActivacion = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/especialidades/activar', activacionForm)
      setIsActivationModalOpen(false)
      fetchData()
    } catch (error) {
      console.error("Error saving activacion:", error)
      alert("Error al activar. Quizá ya está activa para esta convocatoria.")
    }
  }

  const handleDeleteActivacion = async (id: string) => {
    if (confirm("Retirar esta activación anulará su vigencia para la convocatoria. ¿Confirmar?")) {
      try {
        await api.delete(`/especialidades/activaciones/${id}`)
        fetchData()
      } catch (error) {
        alert("Ocurrió un error al eliminar la activación.")
      }
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight uppercase text-slate-900 dark:text-white flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            Especialidades y Vigencia
          </h2>
          <p className="text-slate-500 font-medium">Gestiona el catálogo base y actívalas mediante convocatorias (regla 5 años).</p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('catalogo')}
            className={`px-4 py-2 text-sm font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'catalogo' 
                ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' 
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            Maestro (Catálogo)
          </button>
          <button
            onClick={() => setActiveTab('activaciones')}
            className={`px-4 py-2 text-sm font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'activaciones' 
                ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' 
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            Activaciones Videntes
          </button>
        </div>
      </div>

      {activeTab === 'catalogo' && (
        <div className="space-y-4 animate-in fade-in">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Todas las Especialidades (Base de datos)</h3>
            <Button onClick={() => handleOpenCatalogModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
              <Plus className="h-4 w-4 mr-2" />Nueva Especialidad
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <p className="text-slate-500 font-medium col-span-full">Cargando catálogo...</p>
            ) : especialidades.length === 0 ? (
              <p className="text-slate-500 font-medium col-span-full p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                No hay especialidades registradas en el sistema.
              </p>
            ) : (
              especialidades.map(esp => (
                <div key={esp.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 relative group overflow-hidden">
                  <div className="absolute top-0 w-full h-1 left-0" style={{ backgroundColor: esp.color || '#4f46e5' }} />
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                      <FileBadge2 className="h-6 w-6" />
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleOpenCatalogModal(esp)} className="p-2 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDeleteEspecialidad(esp.id)} className="p-2 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">{esp.nombre}</h4>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-4">{esp.descripcion}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">/{esp.slug}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'activaciones' && (
        <div className="space-y-4 animate-in fade-in">
          <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-300 p-4 rounded-xl flex items-start gap-4 mb-6">
            <AlertCircle className="h-6 w-6 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm uppercase tracking-wide">Lógica de Dominio Institucional</p>
              <p className="text-sm mt-1 opacity-90">
                Las especialidades listadas al público en la web *dependen exclusivamente* de las Convocatorias. 
                Cada activación otorga una vigencia de 5 años. Pasado el tiempo, si no se convoca, desaparece de la vista pública.
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Registro de Activaciones</h3>
            <Button onClick={() => handleOpenActivationModal()} className="font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/30">
              <CalendarCheck className="h-4 w-4 mr-2" />Asignar a Convocatoria
            </Button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Especialidad</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Convocatoria Base</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-center">Periodo</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-center">Estado (5 años)</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Anular</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium animate-pulse">Cargando activaciones...</td>
                  </tr>
                ) : activaciones.length === 0 ? (
                  <tr>
                     <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">No hay especialidades activas ni vigentes en el momento.</td>
                  </tr>
                ) : (
                  activaciones.map(act => (
                    <tr key={act.id} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                       <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{act.especialidad?.nombre || 'Desconocida'}</td>
                       <td className="px-6 py-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                         {act.convocatoria?.titulo} ({act.convocatoria?.anio})
                       </td>
                       <td className="px-6 py-4 text-center">
                         <span className="font-black text-xs uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                           {act.anioActivacion} - {act.anioExpiracion}
                         </span>
                       </td>
                       <td className="px-6 py-4 text-center">
                         {act.estado === 'ACTIVA' ? (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                             VIGENTE
                           </span>
                         ) : (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 border border-red-200 dark:border-red-500/20">
                             EXPIRADA
                           </span>
                         )}
                       </td>
                       <td className="px-6 py-4 text-right">
                         <Button variant="ghost" size="icon" onClick={() => handleDeleteActivacion(act.id)} className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg">
                            <Trash2 className="h-4 w-4" />
                         </Button>
                       </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Catalog Modal */}
      {isCatalogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white">
                {editingEspecialidad ? "Editar Especialidad Base" : "Nueva Especialidad"}
              </h3>
              <button onClick={() => setIsCatalogModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleSaveEspecialidad} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre Oficial</label>
                  <input required value={especialidadForm.nombre} onChange={e => {
                    const val = e.target.value;
                    const slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                    setEspecialidadForm({...especialidadForm, nombre: val, slug})
                  }} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" placeholder="Ej. Educación Inicial" />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Slug URL</label>
                  <input required value={especialidadForm.slug} onChange={e => setEspecialidadForm({...especialidadForm, slug: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm opacity-70" placeholder="educacion-inicial" />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción (Público)</label>
                  <textarea required value={especialidadForm.descripcion} onChange={e => setEspecialidadForm({...especialidadForm, descripcion: e.target.value})} rows={3} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium resize-none" placeholder="Perfil profesional..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Color UI</label>
                  <input type="color" value={especialidadForm.color} onChange={e => setEspecialidadForm({...especialidadForm, color: e.target.value})} className="w-full h-12 bg-transparent rounded-xl cursor-pointer" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Ícono (Lucide)</label>
                  <input value={especialidadForm.icono} onChange={e => setEspecialidadForm({...especialidadForm, icono: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium" placeholder="BookOpen" />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsCatalogModalOpen(false)} className="rounded-xl font-bold uppercase">Cancelar</Button>
                <Button type="submit" className="rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-primary/30">Guardar Maestro</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Activation Modal */}
      {isActivationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white">Nueva Activación</h3>
              <button onClick={() => setIsActivationModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleSaveActivacion} className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Especialidad a Activar</label>
                <select required value={activacionForm.especialidadId} onChange={e => setActivacionForm({...activacionForm, especialidadId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium">
                  <option value="" disabled>Seleccione...</option>
                  {especialidades.map(esp => <option key={esp.id} value={esp.id}>{esp.nombre}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Convocatoria Emisora</label>
                <select required value={activacionForm.convocatoriaId} onChange={e => setActivacionForm({...activacionForm, convocatoriaId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium">
                  <option value="" disabled>Seleccione...</option>
                  {convocatorias.map(c => <option key={c.id} value={c.id}>[{c.anio}] {c.titulo}</option>)}
                </select>
              </div>
              <div className="pt-2">
                 <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                   Nota: Al vincular, la vigencia será de {new Date().getFullYear()} a {new Date().getFullYear() + 5}.
                 </p>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsActivationModalOpen(false)} className="rounded-xl font-bold uppercase">Cancelar</Button>
                <Button type="submit" className="rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-primary/30 bg-emerald-600 hover:bg-emerald-700 text-white">Activar Vigencia</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
