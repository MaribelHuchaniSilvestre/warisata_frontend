"use client"
import React, { useEffect, useState } from 'react'
import { PageHeader } from "@/components/layout/page-header"
import { GraduationCap, ArrowRight, ShieldCheck, Calendar } from "lucide-react"
import Link from "next/link"
import { EspecialidadesService } from "@/services/especialidades.service"

export default function Especialidades() {
  const [especialidades, setEspecialidades] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEspecialidades = async () => {
      try {
        const data: any = await EspecialidadesService.getVigentes()
        setEspecialidades(data)
      } catch (error) {
        console.error("Error al cargar especialidades vigentes:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchEspecialidades()
  }, [])

  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-950">
      <PageHeader 
        title="Oferta Académica" 
        subtitle="Especialidades vigentes acreditadas bajo la normativa nacional de formación docente." 
      />
      
      <div className="container mx-auto px-4 mt-20">
        <div className="flex items-center gap-4 mb-16 p-6 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/10 max-w-2xl">
          <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-1">Acreditación Institucional</p>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Todas las especialidades listadas cuentan con vigencia de 5 años tras su última activación en convocatoria oficial.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-80 rounded-[2.5rem] bg-slate-100 dark:bg-slate-900 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {especialidades.map((esp) => (
              <Link key={esp.id} href={`/especialidades/${esp.slug}`} className="group h-full shadow-lg shadow-primary/5">
                <div className="relative p-10 h-full rounded-[3rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary transition-all duration-300">
                  <div className="flex h-16 w-16 rounded-2xl bg-primary/10 text-primary items-center justify-center mb-8 shadow-xl shadow-primary/5 group-hover:bg-primary group-hover:text-white transition-all">
                    <GraduationCap className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-4 italic uppercase leading-[1.1] group-hover:text-primary transition-colors">
                    {esp.nombre}
                  </h3>
                  
                  {esp.activaciones && esp.activaciones[0] && (
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8 pb-8 border-b border-slate-100 dark:border-slate-800">
                      <Calendar className="h-3 w-4 text-emerald-500" /> 
                      Vigencia: {esp.activaciones[0].anioActivacion} — {esp.activaciones[0].anioExpiracion}
                    </div>
                  )}
                  
                  <div className="mt-auto flex items-center text-[10px] font-black text-slate-400 group-hover:text-primary transition-colors italic uppercase tracking-[0.2em]">
                    Ver Malla Curricular <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        
        {especialidades.length === 0 && !loading && (
          <div className="py-40 text-center text-slate-400 font-bold italic">
            Estamos actualizando el catálogo de especialidades vigentes.
          </div>
        )}
      </div>
    </div>
  )
}
