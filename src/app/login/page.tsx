"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Building2, 
  Mail, 
  Lock, 
  ArrowRight, 
  ShieldCheck,
  ChevronLeft,
  AlertCircle,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import api from '@/services/api'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      console.log('Intentando login con:', { email, password })
      
      const response: any = await api.post('/auth/login', { 
        email, 
        password 
      })
      
      console.log('Respuesta backend:', response)

      // Guardar token y datos del usuario (Ajustado a las llaves de NestJS: accessToken y usuario)
      if (typeof window !== 'undefined') {
        localStorage.setItem('esfm_auth_token', response.accessToken)
        localStorage.setItem('esfm_user', JSON.stringify(response.usuario))
      }

      // Redireccionar al inicio
      window.location.href = '/'
      
    } catch (err: any) {
      console.error('Error detallado en login:', err)
      setError(err?.message || 'Error de conexión. Verifica tus credenciales.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row relative overflow-hidden">
      {/* BACKGROUND DECORATION */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px] opacity-20" />
      </div>

      {/* LEFT PANEL: BRANDING */}
      <div className="hidden lg:flex w-[40%] relative z-10 p-20 flex-col justify-between border-r border-white/5 bg-slate-950/20 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/20">
            <Building2 className="h-6 w-6" />
          </div>
          <span className="text-xl font-black text-white italic tracking-tighter uppercase">
            ES <span className="text-primary not-italic">FM</span> <br/>
            <span className="text-slate-500 not-italic tracking-normal text-xs font-bold leading-none uppercase">Warisata</span>
          </span>
        </Link>

        <div>
           <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 mb-8 inline-block">
             Sistema Académico
           </span>
           <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-none mb-8">
             Acceso <br/>
             <span className="text-slate-500 not-italic">Institucional</span>
           </h2>
           <p className="text-slate-400 text-lg leading-relaxed max-w-sm">
             Gestiona convocatorias, expedientes y recursos digitales desde un solo panel administrativo.
           </p>
        </div>

        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 select-none italic">
           <ShieldCheck className="h-4 w-4" /> Encriptación AES-256 Activa 
        </div>
      </div>

      {/* RIGHT PANEL: FORM */}
      <div className="flex-grow relative z-10 flex items-center justify-center p-8 lg:p-24">
         <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="w-full max-w-md space-y-10"
         >
            <div className="space-y-4">
               <Link href="/" className="lg:hidden flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-10">
                  <ChevronLeft className="h-4 w-4" /> Volver al Inicio
               </Link>
               <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">Bienvenido de Nuevo</h1>
               <p className="text-slate-500 text-sm font-bold">Ingresa tus credenciales para continuar.</p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-xs font-bold"
              >
                <AlertCircle className="h-4 w-4" /> {error}
              </motion.div>
            )}

            <form className="space-y-6" onSubmit={handleLogin}>
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Email Corporativo</label>
                  <div className="relative group">
                     <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 pointer-events-none group-focus-within:text-primary transition-colors" />
                     <input 
                       type="email" 
                       required
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       className="w-full h-16 rounded-[1.5rem] bg-white/5 border border-white/10 px-14 text-white text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-700"
                       placeholder="admin@esfmwarisata.edu.bo"
                     />
                  </div>
               </div>

               <div className="space-y-2">
                  <div className="flex items-center justify-between px-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Contraseña</label>
                     <button type="button" className="text-[9px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors italic">¿La olvidaste?</button>
                  </div>
                  <div className="relative group">
                     <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 pointer-events-none group-focus-within:text-primary transition-colors" />
                     <input 
                       type="password" 
                       required
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       className="w-full h-16 rounded-[1.5rem] bg-white/5 border border-white/10 px-14 text-white text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-700"
                       placeholder="••••••••••••"
                     />
                  </div>
               </div>

               <Button 
                 type="submit"
                 className="w-full h-16 rounded-[1.5rem] text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all transform active:scale-[0.98]"
                 disabled={loading}
               >
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Iniciar Sesión'} 
                 {!loading && <ArrowRight className="ml-3 h-5 w-5" />}
               </Button>
            </form>

            <div className="pt-10 text-center">
               <p className="text-xs font-bold text-slate-600 tracking-tight">
                  ¿No tienes cuenta? <span className="text-white hover:text-primary cursor-pointer transition-colors">Solicita acceso a Secretaría General.</span>
               </p>
            </div>
         </motion.div>
      </div>
    </div>
  )
}
