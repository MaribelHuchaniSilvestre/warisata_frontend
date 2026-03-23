export default function BibliotecaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 selection:bg-academic-gold selection:text-neutral-900">
      <header className="border-b border-white/10 py-6">
        <div className="container px-6 mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-academic-gold rounded-lg flex items-center justify-center text-neutral-900 font-bold">B</div>
            <span className="text-xl font-serif font-bold tracking-tight">BIBLIOTECA VIRTUAL</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-neutral-400">
            <a href="/" className="hover:text-white transition-colors">Volver al Portal</a>
            <a href="/biblioteca" className="text-academic-gold hover:text-white transition-colors">Inicio</a>
            <a href="/biblioteca/buscar" className="hover:text-white transition-colors">Búsqueda Avanzada</a>
            <a href="/biblioteca/tesis" className="hover:text-white transition-colors">Tesis</a>
          </nav>
        </div>
      </header>
      <main className="py-12">
        {children}
      </main>
    </div>
  );
}
