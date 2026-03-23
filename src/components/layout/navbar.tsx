"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X, GraduationCap, LayoutDashboard, LogOut, User } from "lucide-react"

const NAV_LINKS = [
  { name: "Inicio", href: "/" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Trámites", href: "/tramites" },
  { name: "Admisión", href: "/admision" },
  { name: "Especialidades", href: "/especialidades" },
  { name: "Comunicados", href: "/comunicados" },
  { name: "Galería", href: "/galeria" },
  { name: "Biblioteca", href: "/biblioteca" },
]

export const NavBar = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  const [user, setUser] = React.useState<any>(null)
  const pathname = usePathname()

  // Detectar sesión en el montaje
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('esfm_auth_token')
      const userData = localStorage.getItem('esfm_user')
      if (token && userData) {
        try {
          setIsLoggedIn(true)
          setUser(JSON.parse(userData))
        } catch (error) {
          console.error('Error al parsear usuario:', error)
          localStorage.removeItem('esfm_auth_token')
          localStorage.removeItem('esfm_user')
          setIsLoggedIn(false)
        }
      }
    }
  }, [])

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('esfm_auth_token')
      localStorage.removeItem('esfm_user')
      setIsLoggedIn(false)
      setUser(null)
      window.location.reload()
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full glass">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="rounded-[0.75rem] bg-primary p-2 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 uppercase">
                ESFM <span className="text-primary not-italic">WARISATA</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden lg:block">
            <div className="flex items-center space-x-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-2 text-[11px] font-black uppercase tracking-widest transition-all",
                      isActive 
                        ? "text-primary bg-primary/5" 
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                )
              })}

              {isLoggedIn ? (
                <div className="flex items-center gap-3 ml-6 pl-6 border-l border-slate-200 dark:border-slate-800">
                   <div className="flex flex-col items-end mr-2">
                      <span className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">{user?.nombre?.split(' ')[0]}</span>
                      <span className="text-[9px] font-bold text-primary uppercase tracking-widest opacity-70">{user?.rol}</span>
                   </div>
                   <Link href="/admin">
                      <Button size="sm" variant="outline" className="h-10 w-10 p-0 rounded-xl border-slate-200 dark:border-slate-800">
                         <LayoutDashboard className="h-4 w-4" />
                      </Button>
                   </Link>
                   <Button onClick={handleLogout} size="sm" variant="ghost" className="h-10 w-10 p-0 rounded-xl hover:bg-red-500/10 hover:text-red-500">
                      <LogOut className="h-4 w-4" />
                   </Button>
                </div>
              ) : (
                <Link href="/login" className="ml-6">
                  <Button size="sm" className="h-11 px-8 font-black text-[10px] uppercase tracking-[0.2em] rounded-xl shadow-2xl shadow-primary/30">
                    Ingresar
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 focus:outline-none transition-all"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-1 px-4 pb-12 pt-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block rounded-xl px-4 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all",
                  pathname === link.href 
                    ? "text-primary bg-primary/5" 
                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-8 flex flex-col gap-4">
              {isLoggedIn ? (
                <>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 dark:text-white uppercase leading-none mb-1">{user?.nombre}</p>
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{user?.rol}</p>
                    </div>
                  </div>
                  <Button onClick={handleLogout} variant="destructive" className="w-full h-14 rounded-xl flex items-center gap-2">
                    <LogOut className="h-4 w-4" /> Cerrar Sesión
                  </Button>
                </>
              ) : (
                <Link href="/login" className="w-full">
                  <Button className="w-full h-14 rounded-xl font-black uppercase tracking-[0.2em]">Ingresar al Sistema</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
