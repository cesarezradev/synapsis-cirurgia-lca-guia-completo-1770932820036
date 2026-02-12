import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            🏥 Cirurgia LCA
          </Link>
          
          <nav className="hidden md:flex gap-6">
            <Link href="/procedimento" className="text-gray-600 hover:text-blue-600 transition">
              Procedimento
            </Link>
            <Link href="/recuperacao" className="text-gray-600 hover:text-blue-600 transition">
              Recuperação
            </Link>
            <Link href="/especialistas" className="text-gray-600 hover:text-blue-600 transition">
              Especialistas
            </Link>
            <Link href="/prevencao" className="text-gray-600 hover:text-blue-600 transition">
              Prevenção
            </Link>
            <Link href="/faq" className="text-gray-600 hover:text-blue-600 transition">
              FAQ
            </Link>
          </nav>

          <button className="md:hidden text-gray-600">
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}