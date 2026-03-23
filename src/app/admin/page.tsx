"use client"

import React, { useState, useEffect } from "react"
import { 
  Users, 
  FileText, 
  BookOpen, 
  Image as ImageIcon,
  Activity,
  ArrowUpRight,
  RefreshCw
} from "lucide-react"

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    usuarios: 0,
    tramites: 0,
    documentos: 0,
    galerias: 0
  })
  
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    setLoading(true)
    try {
      // In a real app we'd fetch this from the backend
      // Here we simulate loading for the dynamic dashboard feel
      await new Promise(resolve => setTimeout(resolve, 800))
      
      setStats({
        usuarios: 12,
        tramites: 8,
        documentos: 154,
        galerias: 6
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  const STAT_CARDS = [
    { name: "Usuarios Registrados", value: stats.usuarios, icon: Users, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
    { name: "Trámites Activos", value: stats.tramites, icon: FileText, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { name: "Documentos", value: stats.documentos, icon: BookOpen, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { name: "Álbumes", value: stats.galerias, icon: ImageIcon, color: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  ]

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight uppercase text-slate-900 dark:text-white">Resumen General</h2>
          <p className="text-slate-500 font-medium">Estadísticas y estado del sistema</p>
        </div>
        <button 
          onClick={fetchStats}
          disabled={loading}
          className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refrescar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STAT_CARDS.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div 
              key={stat.name} 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${stat.color} opacity-20 group-hover:scale-150 transition-transform duration-500`} />
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-300 dark:text-slate-700 group-hover:text-primary transition-colors" />
              </div>
              
              <div className="relative z-10">
                <p className="text-4xl font-black text-slate-900 dark:text-white mb-1">
                  {loading ? <span className="animate-pulse bg-slate-200 dark:bg-slate-800 h-10 w-16 block rounded-xl" /> : stat.value}
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{stat.name}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-black uppercase tracking-wider text-slate-900 dark:text-white">Actividad Reciente</h3>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
                  <div className="h-3 w-1/2 bg-slate-50 dark:bg-slate-800/50 rounded animate-pulse" />
                </div>
              </div>
            ))}
            {!loading && (
              <p className="text-center text-sm font-medium text-slate-500 pt-4">Las actividades se cargarán aquí.</p>
            )}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 shadow-lg shadow-primary/20 text-white flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black italic tracking-tighter uppercase mb-2">ESFM Warisata</h3>
            <p className="opacity-90 font-medium text-sm leading-relaxed">Sistema de gestión administrativa y portal institucional.</p>
          </div>
          
          <div className="mt-8 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Versión del Sistema</p>
            <p className="text-2xl font-black">v2.0.0</p>
          </div>
        </div>
      </div>
    </div>
  )
}
