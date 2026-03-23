"use client"
import { PageHeader } from "@/components/layout/page-header"
import { Calendar, Tag, ArrowRight } from "lucide-react"
import Link from "next/link"

const COMUNICADOS = [
  { id: 1, titulo: "Inauguración del Semestre Académico 2024", resumen: "Invitamos a toda la comunidad estudiantil a participar del acto central de bienvenida.", fecha: "20 Ago 2024", categoria: "Institucional", slug: "inauguracion" },
  { id: 2, titulo: "Taller sobre Nueva Ley de Educación", resumen: "Capacitación continua para nuestros docentes de todas las especialidades.", fecha: "15 Ago 2024", categoria: "Académico", slug: "taller-ley" },
  { id: 3, titulo: "Resultados de la Convocatoria de Becas", resumen: "Consulta la lista de beneficiarios para el programa de alimentación.", fecha: "10 Ago 2024", categoria: "Bienestar", slug: "resultados-becas" }
]

export default function Comunicados() {
  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-900">
      <PageHeader title="Últimas Noticias" subtitle="Mantente al día con los comunicados y eventos oficiales de la institución." />
      <div className="container mx-auto px-4 mt-20 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COMUNICADOS.map((post) => (
            <div key={post.id} className="group relative flex flex-col bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
              <div className="h-48 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-4 py-1.5 rounded-full bg-white/90 text-[10px] font-black uppercase tracking-widest text-slate-800 backdrop-blur-md border border-white/20">
                    {post.categoria}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent z-0" />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-4 uppercase tracking-tighter">
                  <Calendar className="h-4 w-4" /> {post.fecha}
                </div>
                <h3 className="text-2xl font-black text-slate-950 dark:text-white leading-[1.1] mb-4 group-hover:text-primary transition-colors">
                  {post.titulo}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.resumen}
                </p>
                <Link href={`/comunicados/${post.slug}`} className="mt-auto flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:gap-4 transition-all">
                  Leer más <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
