"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { 
  ArrowRight, 
  GraduationCap, 
  ClipboardCheck, 
  Building2, 
  Library,
  Newspaper,
  Calendar,
  Users,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { EspecialidadesService } from "@/services/especialidades.service"
import { ComunicadosService } from "@/services/comunicados.service"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, ease: "circOut" }
}

export default function Home() {
  const [comunicados, setComunicados] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const posts: any = await ComunicadosService.getDestacados()
        setComunicados(posts || [])
      } catch (error) {
        console.error("Error al cargar datos del inicio:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchHomeData()
  }, [])

  return (
    <div className="flex flex-col w-full bg-white dark:bg-slate-950">
      {/* ── HERO SECTION (BANNER DINÁMICO) ── */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] rounded-full bg-primary/25 blur-[150px] animate-pulse" />
          <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[150px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)] opacity-80" />
        </div>

        <div className="container relative z-10 px-4 mx-auto text-center">
          <motion.div {...fadeIn}>
            <span className="px-6 py-2 rounded-full bg-white/5 text-primary text-[10px] font-black uppercase tracking-[0.4em] border border-white/10 mb-10 inline-block backdrop-blur-md">
              Excelencia en Formación de Maestros
            </span>
            <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-10 italic uppercase leading-[0.85]">
              ES <span className="text-primary not-italic">FM</span> <br/>
              <span className="text-slate-400 not-italic tracking-normal">WARISATA</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 mb-14 font-medium leading-relaxed italic">
              "Donde convergen la sabiduría ancestral de los Andes y la innovación pedagógica del siglo XXI."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="h-16 px-10 text-xs font-black uppercase tracking-widest rounded-2xl group shadow-2xl shadow-primary/40">
                Admisión 2024
                <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xs font-black uppercase tracking-widest rounded-2xl border-white/20 text-white hover:bg-white/5 backdrop-blur-md">
                Ver Especialidades
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Social Proof */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-12 text-white/40 opacity-50 select-none hidden lg:flex">
          <div className="flex items-center gap-2"><div className="h-1 w-8 bg-current" /> <span className="text-[10px] font-black uppercase tracking-widest">Ayllu Warisata</span></div>
          <div className="flex items-center gap-2"><div className="h-1 w-8 bg-current" /> <span className="text-[10px] font-black uppercase tracking-widest">Pedagogía Crítica</span></div>
          <div className="flex items-center gap-2"><div className="h-1 w-8 bg-current" /> <span className="text-[10px] font-black uppercase tracking-widest">Identidad Plurinacional</span></div>
        </div>
      </section>

      {/* ── ACCESOS RÁPIDOS ── */}
      <section className="py-32 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { t: "Especialidades", d: "Malla curricular y formación.", i: GraduationCap, c: "bg-indigo-500", h: "/especialidades" },
            { t: "Trámites Online", d: "Gestión digital centralizada.", i: Building2, c: "bg-amber-500", h: "/tramites" },
            { t: "Biblioteca", d: "Repositorio académico digital.", i: Library, c: "bg-primary", h: "/biblioteca" },
            { t: "Admisión", d: "Procesos y cronogramas.", i: ClipboardCheck, c: "bg-emerald-500", h: "/admision" }
          ].map((item) => (
            <Link key={item.t} href={item.h} className="group p-10 rounded-[3rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500">
               <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center mb-8 text-white shadow-xl", item.c)}>
                  <item.i className="h-7 w-7" />
               </div>
               <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter mb-4">{item.t}</h3>
               <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">{item.d}</p>
               <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Entrar al módulo <ChevronRight className="h-4 w-4" />
               </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── COMUNICADOS RECIENTES (DINÁMICO) ── */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-20">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">Actualidad Institucional</span>
              <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none">Últimos <span className="text-slate-500 not-italic">Comunicados</span></h2>
            </div>
            <Link href="/comunicados" className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors">
              Ver todos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[1, 2, 3].map(i => <div key={i} className="h-96 rounded-[3rem] bg-white/5 animate-pulse" />)}
             </div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {comunicados.length > 0 ? comunicados.map(post => (
                 <div key={post.id} className="group relative flex flex-col bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:bg-white/10 transition-all duration-500">
                    <div className="p-10">
                       <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-primary mb-6">
                          <Calendar className="h-4 w-4" /> {new Date(post.fechaPublicacion).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })}
                       </div>
                       <h3 className="text-2xl font-black italic uppercase leading-tight mb-6 group-hover:text-primary transition-colors">{post.titulo}</h3>
                       <p className="text-slate-400 text-sm leading-relaxed mb-10 line-clamp-3">{post.resumen}</p>
                       <Link href={`/comunicados/${post.id}`} className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white hover:text-primary transition-all">
                          Ver Detalles <ArrowRight className="h-4 w-4" />
                       </Link>
                    </div>
                 </div>
               )) : (
                 <div className="col-span-full py-20 text-center text-slate-500 font-bold italic">No hay comunicados recientes publicados.</div>
               )}
             </div>
          )}
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <section className="py-32 container mx-auto px-4 text-center">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            <div className="space-y-4">
               <p className="text-7xl font-black italic text-slate-900 dark:text-white tracking-tighter">85<span className="text-primary">+</span></p>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Años Inspirando</p>
            </div>
            <div className="space-y-4">
               <p className="text-7xl font-black italic text-slate-900 dark:text-white tracking-tighter">12<span className="text-indigo-500">+</span></p>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Especialidades</p>
            </div>
            <div className="space-y-4">
               <p className="text-7xl font-black italic text-slate-900 dark:text-white tracking-tighter">100<span className="text-emerald-500">%</span></p>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Compromiso Ético</p>
            </div>
            <div className="space-y-4">
               <p className="text-7xl font-black italic text-slate-900 dark:text-white tracking-tighter">2.5k</p>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Futuros Maestros</p>
            </div>
         </div>
      </section>
    </div>
  )
}
