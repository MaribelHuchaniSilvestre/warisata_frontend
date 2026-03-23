import React from "react"
import { motion } from "framer-motion"

interface PageHeaderProps {
  title: string
  subtitle?: string
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="relative pt-24 pb-16 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 italic uppercase">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl text-lg text-slate-400 font-light">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
