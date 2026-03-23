"use client"
import { PageHeader } from "@/components/layout/page-header"
import { ClipboardCheck, ArrowRight, Download, Send } from "lucide-react"

export default function Admision() {
  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-900">
      <PageHeader title="Admisión 2024" subtitle="Tu camino para convertirte en un profesional de la educación comienza aquí." />
      <div className="container mx-auto px-4 mt-20 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative group">
            <div className="absolute inset-x-0 -bottom-4 h-[110%] w-[100%] rounded-[3.5rem] bg-amber-500/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-10 h-full rounded-[3.5rem] bg-slate-950 text-white flex flex-col items-start gap-8 border border-white/10 shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
              <div className="h-20 w-20 rounded-3xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl shadow-amber-500/20">
                <ClipboardCheck className="h-10 w-10" />
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter leading-none">Convocatoria Oficial</h2>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Descarga ahora el documento oficial con todos los requisitos, fechas y sedes de examen. 
                </p>
                <div className="pt-8 flex flex-wrap gap-4">
                  <button className="h-14 px-8 rounded-2xl bg-white text-slate-950 text-sm font-black uppercase tracking-widest hover:bg-slate-100 transition-colors flex items-center gap-2">
                    Descargar PDF <Download className="h-5 w-5" />
                  </button>
                  <button className="h-14 px-8 rounded-2xl bg-slate-800 text-white text-sm font-black uppercase tracking-widest hover:bg-slate-700 transition-colors border border-white/5">
                    Cronograma
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 flex flex-col justify-center space-y-12">
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-amber-600 mb-6">Requisitos de Inscripción</h3>
              <ul className="space-y-4">
                {[
                  "Fotocopia de Cédula de Identidad",
                  "Título de Bachiller original o legalizado",
                  "Certificado de Nacimiento Original",
                  "Formulario de Inscripción impreso",
                  "Comprobante de depósito bancario"
                ].map((req, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-600 dark:text-slate-300 font-medium">
                    <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                    {req}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-8 rounded-[2rem] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4 text-slate-900 dark:text-white">
                <Send className="h-6 w-6 text-primary" />
                <p className="text-lg font-black tracking-tight uppercase">Portal de Postulación</p>
              </div>
              <p className="mt-4 text-slate-500 text-sm leading-relaxed mb-8">
                El sistema de postulación en línea estará habilitado según el cronograma nacional.
              </p>
              <button disabled className="w-full h-12 rounded-xl bg-slate-400 text-white text-sm font-bold uppercase cursor-not-allowed">
                Próximamente
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
