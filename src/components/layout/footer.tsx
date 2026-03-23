import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-100 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800 pb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
              ESFM WARISATA
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Líderes en formación docente con compromiso social y excelencia académica. Transformando el futuro educativo de nuestra región.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Link href="#" className="p-2 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-800 hover:bg-sky-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-800 hover:bg-pink-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-800 hover:bg-red-600 transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-indigo-300">Navegación</h4>
            <ul className="space-y-3">
              <li><Link href="/nosotros" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Nuestra Institución</Link></li>
              <li><Link href="/tramites" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Trámites y Servicios</Link></li>
              <li><Link href="/especialidades" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Especialidades</Link></li>
              <li><Link href="/comunicados" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Últimas Noticias</Link></li>
              <li><Link href="/admision" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Proceso de Admisión</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-indigo-300">Servicios</h4>
            <ul className="space-y-3">
              <li><Link href="/biblioteca" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Biblioteca Virtual</Link></li>
              <li><Link href="/galeria" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Galería de Eventos</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Correo Institucional</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white hover:pl-2 transition-all">Plataforma Virtual</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-indigo-300">Contacto</h4>
            <ul className="space-y-5">
              <li className="flex gap-4">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black">Ubicación</p>
                  <p className="text-slate-300 text-sm">Warisata, La Paz - Bolivia</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black">Teléfono</p>
                  <p className="text-slate-300 text-sm">+591 2 2134567</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black">Email</p>
                  <p className="text-slate-300 text-sm">contacto@esfmwarisata.edu.bo</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} ESFM "Mcal. Andrés de Santa Cruz" Warisata. Todos los derechos reservados.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1 italic">
            Desarrollado con <span className="text-red-500">❤️</span> por ESFM-Dev
          </p>
        </div>
      </div>
    </footer>
  )
}
