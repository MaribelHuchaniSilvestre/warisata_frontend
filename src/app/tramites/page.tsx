"use client"
import React, { useState } from 'react'
import { PageHeader } from "@/components/layout/page-header"
import { 
  FileText, 
  ChevronRight, 
  Clock, 
  CreditCard, 
  MapPin, 
  CheckCircle2, 
  Info,
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

const TRAMITES = [
  { 
    id: 1, 
    nombre: "Certificado de Alumno Regular", 
    costo: "Bs. 20", 
    tiempo: "24 Horas",
    desc: "Certificación oficial que acredita la inscripción activa del estudiante en la gestión académica actual.",
    pasos: [
      "Realizar el depósito en ventanilla del Banco Unión.",
      "Presentar el comprobante original en Secretaría de la ESFM.",
      "Llenar el formulario de solicitud con tus datos personales.",
      "Recoger el certificado firmado por el Director Académico al día siguiente."
    ]
  },
  { 
    id: 2, 
    nombre: "Historial Académico (Kárdex)", 
    costo: "Bs. 50", 
    tiempo: "48 Horas",
    desc: "Documento detallado con el registro de todas las notas obtenidas por semestre.",
    pasos: [
      "Solicitar el pre-informe en el sistema de Control de Estudios.",
      "Pagar el arancel correspondiente en la caja institucional.",
      "Presentar carta de solicitud dirigida a Secretaría General.",
      "Verificación de notas y firma de actas oficiales."
    ]
  },
  { 
    id: 3, 
    nombre: "Trámite de Beca Alimentación", 
    costo: "Gratuito", 
    tiempo: "Anual",
    desc: "Postulación para el beneficio de comedor universitario basado en situación socioeconómica.",
    pasos: [
      "Esperar la convocatoria pública (Febrero de cada año).",
      "Presentar fotocopia de Cédula de Identidad y Certificado de Nacimiento.",
      "Acreditar el promedio académico mínimo (70 pts).",
      "Entrevista con el departamento de Bienestar Estudiantil."
    ]
  }
]

export default function Tramites() {
  const [selected, setSelected] = useState(TRAMITES[0])

  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-950">
      <PageHeader title="Trámites y Gestiones" subtitle="Guía paso a paso para tus solicitudes académicas y administrativas." />
      
      <div className="container mx-auto px-4 mt-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LISTADO DE TRAMITES */}
          <div className="w-full lg:w-1/3 space-y-4">
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">Selecciona un Trámite</p>
             {TRAMITES.map(t => (
               <button
                 key={t.id}
                 onClick={() => setSelected(t)}
                 className={cn(
                   "w-full text-left p-6 rounded-[2rem] border transition-all flex items-center justify-between group",
                   selected.id === t.id 
                    ? "bg-slate-900 text-white border-slate-900 shadow-2xl dark:bg-white dark:text-slate-950" 
                    : "border-slate-100 dark:border-slate-800 text-slate-500 hover:border-primary/50"
                 )}
               >
                 <span className="text-sm font-black uppercase tracking-tighter italic">{t.nombre}</span>
                 <ChevronRight className={cn("h-4 w-4 transition-transform", selected.id === t.id && "translate-x-1")} />
               </button>
             ))}
             
             <div className="mt-12 p-8 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 text-amber-600">
                <div className="flex items-center gap-3 mb-4">
                   <Info className="h-5 w-5" />
                   <p className="text-xs font-black uppercase tracking-widest">Atención Presencial</p>
                </div>
                <p className="text-xs font-bold leading-relaxed">
                   Recuerda que todos los trámites requieren presentación física de documentos en el horario de 08:30 a 16:30.
                </p>
             </div>
          </div>

          {/* DETALLE Y PASOS (WORKFLOW) */}
          <div className="flex-grow">
             <div className="mb-12">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white leading-none mb-6">
                  {selected.nombre}
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">{selected.desc}</p>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                <div className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                   <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                      <CreditCard className="h-7 w-7" />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Costo del Trámite</p>
                      <p className="text-xl font-black text-slate-900 dark:text-white italic">{selected.costo}</p>
                   </div>
                </div>
                <div className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                   <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                      <Clock className="h-7 w-7" />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tiempo Estimado</p>
                      <p className="text-xl font-black text-slate-900 dark:text-white italic">{selected.tiempo}</p>
                   </div>
                </div>
             </div>

             {/* STEPS WORKFLOW */}
             <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-4">
                   Flujo de Pasos <div className="flex-grow h-px bg-slate-100 dark:bg-slate-800" />
                </h3>
                
                <div className="space-y-6 relative ml-6">
                   <div className="absolute top-0 bottom-0 left-[-1.5rem] w-px bg-slate-200 dark:bg-slate-800" />
                   
                   {selected.pasos.map((paso, idx) => (
                      <div key={idx} className="relative group">
                         <div className="absolute top-2 left-[-2.25rem] h-6 w-6 rounded-full bg-white dark:bg-slate-950 border-2 border-primary flex items-center justify-center text-[10px] font-black text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-lg">
                            {idx + 1}
                         </div>
                         <div className="p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all">
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors leading-relaxed">
                               {paso}
                            </p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             <div className="mt-16 pt-16 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <p className="text-xs font-bold text-slate-400 italic">¿Dudas adicionales? Llámanos al +591 2 2841234</p>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:gap-4 transition-all">
                   Descargar Formulario de Solicitud <ArrowRight className="h-4 w-4" />
                 </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
