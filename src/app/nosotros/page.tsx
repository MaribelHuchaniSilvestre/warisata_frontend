"use client"
import React, { useState } from 'react'
import { PageHeader } from "@/components/layout/page-header"
import { 
  Users, 
  GraduationCap, 
  UserCircle, 
  Briefcase, 
  School,
  Phone,
  Mail,
  Locate
} from "lucide-react"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { id: 'directores', label: 'Directores', icon: School },
  { id: 'docentes', label: 'Plantel Docente', icon: GraduationCap },
  { id: 'administrativos', label: 'Administrativos', icon: Briefcase },
  { id: 'servicios', label: 'Personal de Servicio', icon: Users },
  { id: 'parlamento', label: 'Parlamento Estudiantil', icon: UserCircle },
]

const PERSONAL = [
  { id: 1, name: "Lic. Roberto Carlos", role: "Director General", category: "directores", bio: "Gestión Académica e Institucional" },
  { id: 2, name: "Dra. Maria Elena", role: "Directora Académica", category: "directores", bio: "Investigación y Grados" },
  { id: 3, name: "Ing. Juan Mamani", role: "Catedrático de Matemática", category: "docentes", bio: "Álgebra y Cálculo Superior" },
  { id: 4, name: "Lic. Silvia Quispe", role: "Catedrática de Lenguaje", category: "docentes", bio: "Lingüística y Literatura" },
  { id: 5, name: "Sr. Pedro Huanca", role: "Secretaría General", category: "administrativos", bio: "Trámites y Certificaciones" }
]

export default function Nosotros() {
  const [activeCategory, setActiveCategory] = useState('directores')

  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-950">
      <PageHeader title="Nuestra Institución" subtitle="Forjamos los maestros del mañana con identidad, cultura y excelencia." />
      
      {/* HISTORIA / MISION / VISION */}
      <section className="container mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="p-10 rounded-[2.5rem] bg-indigo-50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-500/10 hover:-translate-y-2 transition-transform">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-indigo-600 mb-6">Misión</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              Formar profesionales de la educación con pensamiento crítico, compromiso comunitario y excelencia académica, 
              preservando los valores intrínsecos de nuestra cultura y respondiendo a los desafíos de la modernidad.
            </p>
          </div>
          <div className="p-10 rounded-[2.5rem] bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/10 hover:-translate-y-2 transition-transform">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-amber-600 mb-6">Visión</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              Ser la institución líder en formación docente en el ámbito nacional, reconocida por su innovación pedagógica 
              y su impacto positivo en el desarrollo intercultural de las comunidades.
            </p>
          </div>
          <div className="p-10 rounded-[2.5rem] bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-100 dark:border-emerald-500/10 hover:-translate-y-2 transition-transform">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-emerald-600 mb-6">Historia</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              Fundada en el corazón de la Escuela Ayllu, la ESFM Warisata es heredera de una tradición de resistencia y 
              liberación pedagógica que ha marcado el sistema educativo boliviano por décadas.
            </p>
          </div>
        </div>
      </section>

      {/* ORGANIGRAMA (CONCEPTO VISUAL) */}
      <section className="container mx-auto px-4 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white leading-none">
            Estructura Organizacional
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mt-4" />
        </div>
        <div className="max-w-4xl mx-auto p-12 rounded-[3.5rem] bg-slate-100 dark:bg-slate-900 flex flex-col items-center border border-slate-200 dark:border-slate-800">
           {/* Visual dummy tree */}
           <div className="p-6 px-10 rounded-2xl bg-primary text-white font-black uppercase text-sm shadow-xl">Dirección General</div>
           <div className="h-12 w-0.5 bg-slate-300 dark:bg-slate-700" />
           <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-950">Consejo Académico</div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-950">Administración</div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-950">Bienestar Estudiantil</div>
           </div>
        </div>
      </section>

      {/* PERSONAL POR CATEGORIAS */}
      <section className="container mx-auto px-4 mt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white leading-none">
            Nuestro Equipo
          </h2>
          <p className="text-slate-500 mt-4 text-sm font-bold tracking-widest uppercase">
            Compromiso con la excelencia educativa
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all",
                activeCategory === cat.id 
                  ? "bg-slate-900 text-white shadow-2xl dark:bg-white dark:text-slate-950" 
                  : "text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <cat.icon className="h-4 w-4" /> {cat.label}
            </button>
          ))}
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PERSONAL.filter(p => p.category === activeCategory).map(person => (
            <div key={person.id} className="group flex flex-col items-center text-center p-8 rounded-[3rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500">
               <div className="h-32 w-32 rounded-[2.5rem] bg-slate-200 dark:bg-slate-800 mb-6 overflow-hidden relative group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                    <UserCircle className="h-16 w-16" />
                  </div>
               </div>
               <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tighter italic uppercase mb-1 leading-none">{person.name}</h4>
               <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4">{person.role}</p>
               <p className="text-slate-500 text-xs italic line-clamp-2">{person.bio}</p>
            </div>
          ))}
          {PERSONAL.filter(p => p.category === activeCategory).length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-400 font-bold italic">
              Próximamente más integrantes en esta categoría.
            </div>
          )}
        </div>
      </section>

      {/* CONTACTO */}
      <section className="container mx-auto px-4 mt-32">
         <div className="relative p-12 lg:p-20 rounded-[4rem] bg-slate-900 overflow-hidden">
            <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
               <div>
                  <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-none mb-8">
                    Mantente en <span className="text-primary not-italic">Contacto</span>
                  </h2>
                  <p className="text-slate-400 text-lg mb-12">
                    Estamos aquí para resolver tus dudas académicas y administrativas. 
                    Visítanos o escríbenos a través de nuestros canales oficiales.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 group">
                      <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Locate className="h-6 w-6" />
                      </div>
                      <p className="text-white text-sm font-bold">Av. Panamericana s/n, Warisata, La Paz - Bolivia</p>
                    </div>
                    <div className="flex items-center gap-6 group">
                      <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Phone className="h-6 w-6" />
                      </div>
                      <p className="text-white text-sm font-bold">+591 2 2841234 — +591 71234567</p>
                    </div>
                    <div className="flex items-center gap-6 group">
                      <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Mail className="h-6 w-6" />
                      </div>
                      <p className="text-white text-sm font-bold">contacto@esfmwarisata.edu.bo</p>
                    </div>
                  </div>
               </div>
               
               <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 p-10">
                  <form className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tu Nombre</label>
                       <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="Ej: Juan Perez" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Asunto</label>
                       <select className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-primary transition-colors appearance-none grayscale brightness-200">
                          <option>Trámites Académicos</option>
                          <option>Admisión</option>
                          <option>Consultas Generales</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Mensaje</label>
                       <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-primary transition-colors resize-none" placeholder="Escribe aquí tu consulta..." />
                    </div>
                    <button className="w-full h-14 rounded-2xl bg-primary text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
                      Enviar Mensaje Now
                    </button>
                  </form>
               </div>
            </div>
         </div>
      </section>
    </div>
  )
}
