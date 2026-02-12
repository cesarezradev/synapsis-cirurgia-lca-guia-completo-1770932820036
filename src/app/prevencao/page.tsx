export default function Prevencao() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Prevenção de Lesões do LCA</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <p className="text-gray-700 leading-relaxed mb-6">
              Estudos mostram que até 70% das lesões de LCA podem ser prevenidas com programas adequados de treinamento neuromuscular. A prevenção é especialmente importante para atletas jovens e mulheres, que têm maior risco.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Fatores de Risco</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2 text-red-700">Não-Modificáveis</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Sexo feminino (2-8x maior risco)</li>
                  <li>• Histórico de lesão prévia</li>
                  <li>• Anatomia (Q-angle aumentado)</li>
                  <li>• Frouxidão ligamentar</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2 text-green-700">Modificáveis</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Fraqueza de quadríceps/glúteos</li>
                  <li>• Déficit de propriocepção</li>
                  <li>• Técnica de aterrissagem</li>
                  <li>• Fadiga muscular</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Programas de Prevenção Comprovados</h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-3">🏃 FIFA 11+ (Futebol)</h3>
              <p className="text-gray-700 mb-3">
                Programa desenvolvido pela FIFA que reduz lesões de LCA em até 50%. Inclui:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Aquecimento dinâmico (8 min)</li>
                <li>Exercícios de força, pliometria e equilíbrio (10 min)</li>
                <li>Corridas de velocidade (2 min)</li>
                <li>Frequência: 2-3x por semana, 20 minutos</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-3">🏐 PEP Program (Vôlei/Basquete)</h3>
              <p className="text-gray-700 mb-3">
                Prevent Injury and Enhance Performance. Redução de 72% em lesões sem contato.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Aquecimento (5 min)</li>
                <li>Fortalecimento de membros inferiores (15 min)</li>
                <li>Pliometria e agilidade (10 min)</li>
                <li>Frequência: 3x por semana, 30 minutos</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">⚽ ACL Prevention Protocol (Geral)</h3>
              <p className="text-gray-700 mb-3">
                Protocolo genérico aplicável a diversos esportes:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Fortalecimento de quadríceps e isquiotibiais (relação 1:1)</li>
                <li>Controle neuromuscular de tronco e quadril</li>
                <li>Treinamento de aterrissagem (técnica correta)</li>
                <li>Propriocepção e equilíbrio</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Técnica Correta de Aterrissagem</h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-bold text-red-600 mb-2">❌ Evite</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Joelhos em valgo (para dentro)</li>
                    <li>• Aterrissagem com pernas retas</li>
                    <li>• Tronco ereto/rígido</li>
                    <li>• Aterrissagem assimétrica</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-green-600 mb-2">✅ Faça</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Joelhos alinhados com os pés</li>
                    <li>• Aterrissagem suave (absorção)</li>
                    <li>• Flexão de joelhos/quadris/tornozelos</li>
                    <li>• Tronco ligeiramente inclinado</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Exercícios Específicos</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold">1. Nordic Hamstrings</h3>
                <p className="text-sm text-gray-600">Fortalecimento excêntrico dos isquiotibiais. 3x10 reps, 2x/semana.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold">2. Single-Leg Squats</h3>
                <p className="text-sm text-gray-600">Controle neuromuscular e equilíbrio. 3x15 reps cada perna, 3x/semana.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold">3. Box Jumps com Aterrissagem</h3>
                <p className="text-sm text-gray-600">Foco na técnica correta de aterrissagem. 3x10 reps, 2x/semana.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold">4. Lateral Band Walks</h3>
                <p className="text-sm text-gray-600">Fortalecimento de glúteo médio. 3x20 passos, 3x/semana.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold">5. Balance Board</h3>
                <p className="text-sm text-gray-600">Propriocepção e estabilização dinâmica. 3x1min cada perna, diariamente.</p>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-green-50 border-l-4 border-green-400 p-4">
              <p className="text-sm font-semibold mb-2">✅ Recomendação Final</p>
              <p className="text-sm text-gray-700">
                A prevenção funciona! Atletas que seguem programas neuromusculares estruturados apresentam redução de 50-70% no risco de lesão de LCA. Invista 20-30 minutos, 2-3x por semana, e proteja seu joelho para o resto da vida.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}