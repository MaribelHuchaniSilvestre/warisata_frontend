"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  BookOpen,
  Image as ImageIcon,
  MessageSquare,
  GraduationCap,
  Moon,
  Sun,
  ShieldCheck
} from "lucide-react"

const ADMIN_LINKS = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Usuarios", href: "/admin/usuarios", icon: Users },
  { name: "Especialidades", href: "/admin/especialidades", icon: GraduationCap },
  { name: "Comunicados", href: "/admin/comunicados", icon: MessageSquare },
  { name: "Biblioteca", href: "/admin/biblioteca", icon: BookOpen },
  { name: "Galería", href: "/admin/galeria", icon: ImageIcon },
  { name: "Trámites", href: "/admin/tramites", icon: FileText },
  { name: "Configuración", href: "/admin/configuracion", icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check auth
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('esfm_auth_token')
      const userData = localStorage.getItem('esfm_user')
      if (!token || !userData) {
        router.push('/login')
      } else {
        setUser(JSON.parse(userData))
      }

      // Check dark mode
      if (document.documentElement.classList.contains('dark')) {
        setIsDarkMode(true)
      }
    }

    const checkMobile = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
      if (mobile) setIsOpen(false)
      else setIsOpen(true)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [router])

  const toggleDarkMode = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setIsDarkMode(false)
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDarkMode(true)
    }
  }

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('esfm_auth_token')
      localStorage.removeItem('esfm_user')
      router.push('/')
    }
  }

  // Prevent rendering on server
  if (!user && typeof window !== 'undefined') return <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">Cargando...</div>

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-20"
        )}
      >
        <div className="h-20 flex items-center justify-center border-b border-slate-200 dark:border-slate-800 px-4">
          <Link href="/" className={cn("flex items-center gap-2", !isOpen && "lg:hidden")}>
            <div className="bg-primary p-2 rounded-xl text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            {isOpen && <span className="font-black text-xl italic tracking-tighter uppercase text-slate-900 dark:text-white">Admin Panel</span>}
          </Link>
          {!isOpen && <ShieldCheck className="h-6 w-6 text-primary hidden lg:block" />}
        </div>

        <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-3">
          {ADMIN_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
            const Icon = link.icon
            return (
              <Link key={link.name} href={link.href}>
                <div className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl transition-all cursor-pointer",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 font-bold" 
                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                )}>
                  <Icon className="h-5 w-5 shrink-0" />
                  {isOpen && <span className="text-sm font-medium uppercase tracking-wide">{link.name}</span>}
                </div>
              </Link>
            )
          })}
        </div>
        
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-xl"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-3" />
            {isOpen && <span>Cerrar Sesión</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn(
        "flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out",
        isOpen ? "lg:ml-64" : "lg:ml-20"
      )}>
        {/* Topbar */}
        <header className="sticky top-0 z-40 h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:flex"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white hidden sm:block">Panel de Control</h1>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="rounded-full bg-slate-100 dark:bg-slate-800">
              {isDarkMode ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-slate-600" />}
            </Button>
            
            <div className="flex items-center gap-3 border-l pl-4 border-slate-200 dark:border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">{user?.nombre}</p>
                <p className="text-xs text-primary font-semibold uppercase">{user?.rol}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                {user?.nombre?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Backdrop */}
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
