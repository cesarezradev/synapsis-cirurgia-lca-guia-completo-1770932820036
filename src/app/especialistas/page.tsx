export default function Especialistas() {
  const especialistasBrasil = [
    {
      nome: 'Dr. Moisés Cohen',
      hospital: 'Hospital Israelita Albert Einstein (SP)',
      especialidade: 'Cirurgia do Joelho e Medicina Esportiva',
      destaque: 'Ex-médico da Seleção Brasileira',
    },
    {
      nome: 'Dr. Gilberto Luis Camanho',
      hospital: 'Hospital das Clínicas - USP (SP)',
      especialidade: 'Ortopedia e Medicina do Esporte',
      destaque: 'Professor Titular da USP',
    },
    {
      nome: 'Dr. José Fábio Lana',
      hospital: 'IOC - Instituto do Osso e da Cartilagem (SP)',
      especialidade: 'Medicina Regenerativa e Ortobiologia',
      destaque: 'Especialista em tratamentos biológicos',
    },
    {
      nome: 'Dr. Arnaldo José Hernandez',
      hospital: 'IOT - HC-FMUSP (SP)',
      especialidade: 'Medicina do Esporte',
      destaque: 'Coordenador de Medicina Esportiva IOT-USP',
    },
    {
      nome: 'Dr. Diego Costa Astur',
      hospital: 'Hospital Sírio-Libanês (SP)',
      especialidade: 'Cirurgia do Joelho',
      destaque: 'Especialista em lesões ligamentares',
    },
    {
      nome: 'Dr. Adriano Karpstein',
      hospital: 'Copa Star (RJ)',
      especialidade: 'Ortopedia e Traumatologia',
      destaque: 'Médico de clubes do futebol brasileiro',
    },
  ];

  const especialistasEUA = [
    {
      nome: 'Dr. James Andrews',
      hospital: 'Andrews Institute (Alabama)',
      especialidade: 'Cirurgia Ortopédica e Medicina Esportiva',
      destaque: 'Lenda da cirurgia esportiva, atendeu NFL/MLB/NBA',
    },
    {
      nome: 'Dr. Neal ElAttrache',
      hospital: 'Kerlan-Jobe Institute (Los Angeles)',
      especialidade: 'Ombro e Joelho',
      destaque: 'Médico do Los Angeles Dodgers e LA Rams',
    },
    {
      nome: 'Dr. Robert F. LaPrade',
      hospital: 'Twin Cities Orthopedics (Minneapolis)',
      especialidade: 'Cirurgia Complexa do Joelho',
      destaque: 'Referência mundial em lesões multiligamentares',
    },
    {
      nome: 'Dr. Christopher Ahmad',
      hospital: 'Columbia University Medical Center (NY)',
      especialidade: 'Medicina Esportiva',
      destaque: 'Médico do New York Yankees',
    },
    {
      nome: 'Dr. Freddie Fu',
      hospital: 'UPMC Sports Medicine (Pittsburgh)',
      especialidade: 'Joelho e Ombro',
      destaque: 'Pioneiro em técnicas de dupla banda de LCA',
    },
    {
      nome: 'Dr. Timothy Hewett',
      hospital: 'Mayo Clinic (Rochester)',
      especialidade: 'Biomecânica e Prevenção',
      destaque: 'Especialista em prevenção de lesões do LCA',
    },
  ];

  return (
    <div className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Especialistas Renomados</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Cirurgiões ortopedistas de referência em cirurgia de LCA no Brasil e Estados Unidos
        </p>

        {/* Brasil */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-4xl">🇧🇷</span>
            <h2 className="text-3xl font-bold">Brasil</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {especialistasBrasil.map((medico, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl mb-4">
                  👨‍⚕️
                </div>
                <h3 className="font-bold text-lg mb-2">{medico.nome}</h3>
                <p className="text-sm text-blue-600 mb-2">{medico.hospital}</p>
                <p className="text-sm text-gray-600 mb-3">{medico.especialidade}</p>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 italic">{medico.destaque}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EUA */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-4xl">🇺🇸</span>
            <h2 className="text-3xl font-bold">Estados Unidos</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {especialistasEUA.map((medico, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl mb-4">
                  👨‍⚕️
                </div>
                <h3 className="font-bold text-lg mb-2">{medico.nome}</h3>
                <p className="text-sm text-blue-600 mb-2">{medico.hospital}</p>
                <p className="text-sm text-gray-600 mb-3">{medico.especialidade}</p>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 italic">{medico.destaque}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 bg-yellow-50 border-l-4 border-yellow-400 p-6">
          <p className="text-sm font-semibold mb-2">ℹ️ Informação Importante</p>
          <p className="text-sm text-gray-700">
            Esta lista é informativa e não substitui a recomendação do seu médico ortopedista. 
            A escolha do cirurgião deve levar em conta sua localização, plano de saúde e 
            disponibilidade. Busque sempre profissionais com título de especialista pela SBOT 
            (Brasil) ou AAOS (EUA).
          </p>
        </div>
      </div>
    </div>
  )
}