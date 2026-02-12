import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Cirurgia de LCA: Guia Completo
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Tudo que você precisa saber sobre a reconstrução do Ligamento Cruzado Anterior
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/procedimento" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Sobre o Procedimento
            </Link>
            <Link href="/especialistas" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition">
              Encontrar Especialista
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">200.000+</div>
            <div className="text-gray-600">Cirurgias por ano nos EUA</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">6-9 meses</div>
            <div className="text-gray-600">Tempo médio de recuperação</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">85-95%</div>
            <div className="text-gray-600">Taxa de sucesso</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Explore o Guia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/procedimento" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-bold mb-2">O Procedimento</h3>
              <p className="text-gray-600">Entenda como funciona a cirurgia de reconstrução do LCA</p>
            </Link>

            <Link href="/recuperacao" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-2">Recuperação</h3>
              <p className="text-gray-600">Protocolo de fisioterapia e reabilitação pós-cirurgia</p>
            </Link>

            <Link href="/especialistas" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-bold mb-2">Especialistas</h3>
              <p className="text-gray-600">Cirurgiões renomados no Brasil e Estados Unidos</p>
            </Link>

            <Link href="/prevencao" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Prevenção</h3>
              <p className="text-gray-600">Como evitar lesões no ligamento cruzado anterior</p>
            </Link>

            <Link href="/faq" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">❓</div>
              <h3 className="text-xl font-bold mb-2">FAQ</h3>
              <p className="text-gray-600">Perguntas frequentes sobre a cirurgia de LCA</p>
            </Link>

            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2">Emergência</h3>
              <p className="text-blue-100">Entre em contato com um especialista agora</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}