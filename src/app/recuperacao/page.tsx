export default function Recuperacao() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Recuperação e Reabilitação</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Linha do Tempo da Recuperação</h2>
            <p className="text-gray-700 mb-6">
              A recuperação após cirurgia de LCA é um processo gradual que leva de 6 a 12 meses para retorno completo às atividades esportivas.
            </p>

            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="font-bold text-lg mb-2">Semanas 0-2: Pós-operatório Imediato</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Controle de dor e edema (gelo, elevação)</li>
                  <li>Proteção da ferida cirúrgica</li>
                  <li>Exercícios isométricos de quadríceps</li>
                  <li>Mobilização passiva do joelho</li>
                  <li>Uso de muletas com carga parcial</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-6">
                <h3 className="font-bold text-lg mb-2">Semanas 2-6: Fase de Proteção</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Ganho progressivo de amplitude de movimento</li>
                  <li>Fortalecimento isométrico e isotônico leve</li>
                  <li>Propriocepção básica (equilíbrio)</li>
                  <li>Progressão para carga total</li>
                  <li>Retirada das muletas (geralmente 4ª semana)</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-400 pl-6">
                <h3 className="font-bold text-lg mb-2">Semanas 6-12: Fortalecimento</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Fortalecimento progressivo de quadríceps e posteriores</li>
                  <li>Exercícios de cadeia fechada (leg press, agachamento)</li>
                  <li>Propriocepção avançada</li>
                  <li>Início de atividades de baixo impacto (bicicleta, natação)</li>
                  <li>Marcha sem claudicação</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-300 pl-6">
                <h3 className="font-bold text-lg mb-2">Meses 3-6: Retorno Funcional</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Fortalecimento de alta intensidade</li>
                  <li>Exercícios pliométricos (saltos)</li>
                  <li>Corrida em linha reta (4º mês)</li>
                  <li>Mudanças de direção progressivas</li>
                  <li>Exercícios específicos do esporte</li>
                </ul>
              </div>

              <div className="border-l-4 border-green-500 pl-6">
                <h3 className="font-bold text-lg mb-2">Meses 6-12: Retorno ao Esporte</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Testes funcionais (força, salto, agilidade)</li>
                  <li>Retorno gradual ao esporte (treinos)</li>
                  <li>Progressão para competição (9-12 meses)</li>
                  <li>Monitoramento contínuo</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Critérios para Retorno ao Esporte</h2>
            <p className="text-gray-700 mb-4">O retorno ao esporte NÃO deve ser baseado apenas no tempo. Critérios objetivos incluem:</p>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-bold mb-3">Testes Funcionais</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✅ <strong>Força de quadríceps:</strong> ≥90% do lado não operado</li>
                <li>✅ <strong>Hop tests:</strong> &gt;90% de simetria entre membros</li>
                <li>✅ <strong>Amplitude de movimento:</strong> Igual ao lado contralateral</li>
                <li>✅ <strong>Testes de agilidade:</strong> Performance comparável</li>
                <li>✅ <strong>Confiança psicológica:</strong> Sem medo de re-lesão</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Cuidados Importantes</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-bold text-red-700 mb-2">❌ Evite</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Retorno precoce ao esporte</li>
                  <li>• Pular etapas da reabilitação</li>
                  <li>• Exercícios de cadeia aberta precoces</li>
                  <li>• Torção/pivot antes de 4 meses</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-green-700 mb-2">✅ Faça</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Fisioterapia regular (3-5x/semana)</li>
                  <li>• Exercícios em casa diariamente</li>
                  <li>• Crioterapia pós-exercício</li>
                  <li>• Comunicação com cirurgião e fisio</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <p className="text-sm font-semibold mb-2">💡 Dica Profissional</p>
              <p className="text-sm text-gray-700">
                Atletas de elite costumam levar 9-12 meses para retornar. Retornos precoces (&lt;9 meses) aumentam significativamente o risco de re-ruptura. Seja paciente!
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}