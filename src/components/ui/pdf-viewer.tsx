"use client"

import React from 'react'

interface PDFViewerProps {
  url: string
  title?: string
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ url, title }) => {
  return (
    <div className="w-full h-full bg-slate-900 overflow-hidden flex flex-col">
      {/* Barra de herramientas estilizada */}
      <div className="p-4 bg-slate-950 border-b border-white/10 flex justify-between items-center text-white">
        <h4 className="text-xs font-black uppercase tracking-widest truncate max-w-[70%]">
          {title || "Vista Previa de Documento"}
        </h4>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-2 rounded-lg bg-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary/80 transition-all shadow-xl"
        >
          Pantalla Completa
        </a>
      </div>

      <div className="flex-grow bg-slate-800 relative">
        <iframe 
          src={`${url}#toolbar=0&navpanes=0`} 
          className="w-full h-full border-none shadow-2xl"
          title={title}
        />
        {/* Capa de protección sutil (opcional) */}
        <div className="absolute top-0 right-0 p-4 pointer-events-none">
          <span className="text-[10px] font-bold text-white/30 tracking-tighter uppercase italic select-none">
            Visor Institucional
          </span>
        </div>
      </div>
    </div>
  )
}
