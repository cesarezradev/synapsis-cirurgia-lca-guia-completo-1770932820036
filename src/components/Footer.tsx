export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Sobre o Site</h3>
            <p className="text-gray-400 text-sm">
              Guia informativo sobre cirurgia de reconstrução do Ligamento Cruzado Anterior (LCA). Conteúdo educacional baseado em evidências científicas.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/procedimento" className="hover:text-white transition">Procedimento</a></li>
              <li><a href="/recuperacao" className="hover:text-white transition">Recuperação</a></li>
              <li><a href="/especialistas" className="hover:text-white transition">Especialistas</a></li>
              <li><a href="/prevencao" className="hover:text-white transition">Prevenção</a></li>
              <li><a href="/faq" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Aviso Legal</h3>
            <p className="text-gray-400 text-sm">
              Este site tem caráter informativo e educacional. As informações não substituem consulta, diagnóstico ou tratamento médico profissional. Sempre consulte um médico ortopedista.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Cirurgia LCA - Guia Completo. Conteúdo educacional. Desenvolvido com Next.js 14.</p>
          <p className="mt-2">Não oferecemos serviços médicos. Consulte sempre um profissional de saúde.</p>
        </div>
      </div>
    </footer>
  )
}