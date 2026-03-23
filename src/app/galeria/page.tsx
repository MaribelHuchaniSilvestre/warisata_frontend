"use client"
import { PageHeader } from "@/components/layout/page-header"
import { Camera, Image as ImageIcon } from "lucide-react"

const ALBUMS = [
  { id: 1, titulo: "Aniversario LXXXV", fecha: "Abre 2024", count: 24 },
  { id: 2, titulo: "Talleres de Robótica", fecha: "Sep 2024", count: 12 },
  { id: 3, titulo: "Desfile Escolar", fecha: "Ago 2024", count: 56 },
  { id: 4, titulo: "Laboratorios de Química", fecha: "Ago 2024", count: 32 }
]

export default function Galeria() {
  return (
    <div className="flex flex-col w-full pb-24 bg-white dark:bg-slate-900">
      <PageHeader title="Galería Fotográfica" subtitle="Capturando los momentos que definen nuestra identidad y vida académica." />
      <div className="container mx-auto px-4 mt-20 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ALBUMS.map((album) => (
            <div key={album.id} className="group relative aspect-square rounded-[3rem] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300">
              <div className="absolute top-6 left-6 z-10">
                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                  <Camera className="h-5 w-5" />
                </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent z-0 opacity-60 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute bottom-10 left-10 z-10 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-2 block">
                  {album.fecha}
                </span>
                <h3 className="text-2xl font-black text-white leading-none tracking-tighter">
                  {album.titulo}
                </h3>
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest pt-2">
                  <ImageIcon className="h-4 w-4" /> {album.count} Imágenes
                </div>
              </div>
              
              <div className="absolute inset-0 z-0 scale-110 group-hover:scale-100 transition-transform duration-500 opacity-20 group-hover:opacity-10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
