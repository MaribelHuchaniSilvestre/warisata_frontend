"use client"

import React, { useState, useEffect } from 'react'
import { PageHeader } from "@/components/layout/page-header"
import { 
  Search, 
  Filter, 
  FileText, 
  BookOpen, 
  Calendar, 
  Download, 
  Eye, 
  ChevronRight,
  Library,
  GraduationCap,
  X
} from "lucide-react"
import { PDFViewer } from "@/components/ui/pdf-viewer"
import { BibliotecaService } from "@/services/biblioteca.service"
import api from "@/services/api"
import { cn } from "@/lib/utils"

export default function Biblioteca() {
  const [activeTab, setActiveTab] = useState<string>("todos") // categoriaId
  const [activeYear, setActiveYear] = useState<number | null>(null)
  const [selectedEspecialidad, setSelectedEspecialidad] = useState<string>("todas")
  const [selectedDoc, setSelectedDoc] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  
  const [documents, setDocuments] = useState<any[]>([])
  const [categorias, setCategorias] = useState<any[]>([])
  const [especialidades, setEspecialidades] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch Metadata (Categorias y Especialidades)
  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [catRes, espRes] = await Promise.all([
          BibliotecaService.getCategorias(),
          api.get('/especialidades')
        ])
        setCategorias(Array.isArray(catRes) ? catRes : catRes.data || [])
        setEspecialidades(Array.isArray(espRes) ? espRes : espRes.data || [])
      } catch (e) {
        console.error("Error loading categories", e)
      }
    }
    fetchMeta()
  }, [])

  // Fetch Documents
  useEffect(() => {
    const fetchDocs = async () => {
      setLoading(true)
      try {
        const filter: any = {}
        if (searchQuery.trim() !== "") filter.query = searchQuery
        if (activeTab !== "todos") filter.categoriaId = activeTab
        if (activeYear) filter.anio = activeYear
        if (selectedEspecialidad !== "todas") filter.especialidadId = selectedEspecialidad
        
        const res = await BibliotecaService.search(filter)
        setDocuments(Array.isArray(res) ? res : res.data || [])
      } catch (error) {
        console.error("Error fetching docs", error)
      } finally {
        setLoading(false)
      }
    }
    
    // Debounce simple
    const timer = setTimeout(() => {
      fetchDocs()
    }, 300)
    
    return () => clearTimeout(timer)
  }, [searchQuery, activeTab, activeYear, selectedEspecialidad])

  const years = Array.from(new Set(documents.map(d => d.anio))).sort((a, b) => b - a)
  // If no documents yet, show recent years as placeholders
  const displayYears = years.length > 0 ? years : [new Date().getFullYear(), new Date().getFullYear()-1, new Date().getFullYear()-2, new Date().getFullYear()-3]

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950">
      {/* HEADER DIFERENCIADO (SUB-APP) */}
      <div className="bg-slate-900 border-b border-white/5 py-12 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots pattern-slate-800 pattern-bg-transparent pattern-size-4 pattern-opacity-10" />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-6">
            <div className="h-16 w-16 rounded-[1.5rem] bg-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20 ring-4 ring-indigo-500/20">
              <Library className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-black text-white italic uppercase tracking-tighter leading-none mb-2">
                Repositorio <span className="text-indigo-400 not-italic">Académico</span>
              </h1>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                Biblioteca Digital ESFM Warisata
              </p>
            </div>
          </div>
          
          <div className="flex-grow max-w-xl relative group w-full md:w-auto">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[30px] opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative flex items-center h-16 rounded-2xl bg-white/5 border border-white/10 px-6 backdrop-blur-md focus-within:border-indigo-500 transition-all">
              <Search className="h-5 w-5 text-slate-400 mr-4" />
              <input 
                type="text" 
                placeholder="Buscar tesis, guías, normativas, autores..." 
                className="w-full bg-transparent outline-none text-white text-sm placeholder:text-slate-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-white/50 hover:text-white ml-4">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        {/* SIDEBAR FILTROS */}
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-10">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex items-center gap-2">
              <Filter className="h-3 w-3" /> Categorías
            </h3>
            <nav className="flex flex-col gap-1">
              <button 
                onClick={() => setActiveTab("todos")}
                className={cn(
                  "px-4 py-3 rounded-xl text-left text-sm font-bold transition-all",
                  activeTab === "todos" ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                )}
              >
                Todos los Documentos
              </button>
              {categorias.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-left text-sm font-bold transition-all",
                    activeTab === cat.id ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                  )}
                >
                  {cat.nombre}
                </button>
              ))}
            </nav>
          </div>

          <div>
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> Especialidad
            </h3>
            <select 
              value={selectedEspecialidad} 
              onChange={e => setSelectedEspecialidad(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <option value="todas">Todas las Areas</option>
              {especialidades.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
            </select>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Filtros por Año
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button 
                  onClick={() => setActiveYear(null)}
                  className={cn("px-2 py-2 text-xs font-black rounded-lg border transition-all col-span-3", activeYear === null ? "bg-indigo-600 text-white border-indigo-600" : "border-slate-200 dark:border-slate-800 text-slate-500 hover:border-indigo-400")}
                >
                  Cualquier Año
                </button>
              {displayYears.slice(0, 9).map(year => (
                <button 
                  key={year} 
                  onClick={() => setActiveYear(year)}
                  className={cn("px-2 py-2 text-xs font-black rounded-lg border transition-all", activeYear === year ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20" : "border-slate-200 dark:border-slate-800 text-slate-500 hover:border-indigo-400 hover:text-indigo-500")}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* RESULTS GRID (TIPO LISTA ACADÉMICA) */}
        <div className="flex-grow space-y-6">
          <div className="flex justify-between flex-wrap gap-4 items-center mb-8">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
              {loading ? "Buscando..." : `${documents.length} resultados encontrados`}
            </p>
          </div>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {!loading && documents.length === 0 && (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800 border-dashed">
                <FileText className="h-16 w-16 mb-4 opacity-50" />
                <p className="text-xl font-bold uppercase tracking-widest opacity-50">No hay documentos con esos criterios</p>
              </div>
            )}
            {documents.map(doc => (
              <div 
                key={doc.id}
                className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col sm:flex-row items-start gap-6"
              >
                <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-500/20">
                  <FileText className="h-7 w-7" />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      <BookOpen className="h-3 w-3 mr-1" /> {doc.categoria?.nombre || "General"}
                    </span>
                    {doc.especialidad && (
                      <span className="inline-flex items-center text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
                        {doc.especialidad.nombre}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer truncate" title={doc.titulo} onClick={() => setSelectedDoc(doc)}>
                    {doc.titulo}
                  </h3>
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-4">
                    <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded"><Calendar className="h-3 w-3" /> {doc.anio}</span>
                    <span className="truncate">Por: {doc.autor || 'Institucional'}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button 
                      onClick={() => setSelectedDoc(doc)}
                      className="inline-flex items-center px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 hover:bg-indigo-600 transition-all shadow-lg"
                    >
                      <Eye className="h-4 w-4 mr-2" /> Leer Online
                    </button>
                    <a 
                      href={doc.archivoUrl} target="_blank" rel="noreferrer"
                      className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 text-[10px] font-black uppercase tracking-[0.2em] transition-all bg-white dark:bg-slate-900"
                    >
                      <Download className="h-4 w-4 mr-2" /> Descargar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* VISOR MODAL (OVERLAY) */}
      {selectedDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={() => setSelectedDoc(null)} />
          <div className="relative w-full h-full max-w-7xl bg-slate-900 rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col border border-white/10 animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 lg:p-6 bg-slate-950 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="h-12 w-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/20 shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-white text-sm lg:text-lg font-black uppercase tracking-widest truncate line-clamp-1 italic">{selectedDoc.titulo}</h2>
                  <p className="text-slate-400 text-xs font-bold mt-1">
                    {selectedDoc.categoria?.nombre || "General"} • {selectedDoc.anio} {selectedDoc.autor ? `• Autor: ${selectedDoc.autor}` : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                 <a href={selectedDoc.archivoUrl} target="_blank" rel="noreferrer" className="hidden lg:flex items-center px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all">
                  <Download className="h-4 w-4 mr-2" /> PDF Externo
                 </a>
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="h-10 w-10 lg:h-12 lg:w-12 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-red-500 hover:text-white transition-all font-black border border-white/10"
                >
                  <X className="h-5 w-5 md:h-6 md:w-6" />
                </button>
              </div>
            </div>
            <div className="flex-grow relative bg-[#525659] flex items-center justify-center p-4">
              <iframe 
                src={`${selectedDoc.archivoUrl}#view=FitH`} 
                className="w-full h-full rounded-xl border-none shadow-inner" 
                title={selectedDoc.titulo}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
