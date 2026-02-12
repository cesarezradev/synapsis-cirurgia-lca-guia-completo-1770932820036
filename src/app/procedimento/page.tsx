export default function Procedimento() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">O Procedimento Cirúrgico</h1>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">O que é o LCA?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O Ligamento Cruzado Anterior (LCA) é uma das estruturas mais importantes do joelho. Ele conecta o fêmur (osso da coxa) à tíbia (osso da perna) e é responsável por estabilizar o joelho durante movimentos de rotação e mudanças bruscas de direção.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Lesões no LCA são extremamente comuns em atletas de esportes que envolvem cortes rápidos, saltos e mudanças de direção, como futebol, basquete, vôlei e esqui.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Quando a Cirurgia é Necessária?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A cirurgia de reconstrução do LCA é recomendada em casos de:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Ruptura completa do ligamento</li>
              <li>Instabilidade recorrente do joelho</li>
              <li>Atletas que desejam retornar às atividades de alto impacto</li>
              <li>Pessoas jovens e ativas que querem manter qualidade de vida</li>
              <li>Lesões associadas (menisco, cartilagem)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Como Funciona a Cirurgia?</h2>
            <div className="bg-blue-50 p-6 rounded-lg mb-4">
              <h3 className="font-bold mb-3">Técnica Cirúrgica</h3>
              <p className="text-gray-700 mb-4">
                A cirurgia de LCA é realizada por artroscopia (técnica minimamente invasiva) e geralmente dura de 1 a 2 horas.
              </p>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li><strong>Anestesia:</strong> Geralmente raquidiana ou geral</li>
                <li><strong>Enxertos:</strong> Escolha entre tendão patelar, tendões flexores (semitendinoso/grácil) ou aloenxerto</li>
                <li><strong>Remoção do ligamento lesionado:</strong> O LCA rompido é removido via artroscopia</li>
                <li><strong>Perfuração dos túneis:</strong> Túneis são feitos no fêmur e na tíbia</li>
                <li><strong>Passagem do enxerto:</strong> O novo ligamento é posicionado nos túneis</li>
                <li><strong>Fixação:</strong> Parafusos bioabsorvíveis ou metálicos fixam o enxerto</li>
              </ol>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Tipos de Enxerto</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border-2 border-blue-200 p-4 rounded-lg">
                <h3 className="font-bold mb-2">Tendão Patelar</h3>
                <p className="text-sm text-gray-600 mb-2">"Padrão-ouro" para atletas</p>
                <p className="text-xs text-gray-500">Maior resistência, fixação óssea em ambas extremidades. Maior dor pós-op.</p>
              </div>
              <div className="border-2 border-blue-200 p-4 rounded-lg">
                <h3 className="font-bold mb-2">Flexores (ST/G)</h3>
                <p className="text-sm text-gray-600 mb-2">Menos dor pós-operatória</p>
                <p className="text-xs text-gray-500">Recuperação mais rápida, menor morbidade. Ligeiramente menos resistente.</p>
              </div>
              <div className="border-2 border-blue-200 p-4 rounded-lg">
                <h3 className="font-bold mb-2">Aloenxerto</h3>
                <p className="text-sm text-gray-600 mb-2">Enxerto de doador</p>
                <p className="text-xs text-gray-500">Sem morbidade da área doadora. Maior risco de re-ruptura em jovens.</p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Tempo de Internação e Pós-Operatório Imediato</h2>
            <p className="text-gray-700 mb-4">
              A maioria dos pacientes recebe alta no mesmo dia ou após 1 noite de internação. O pós-operatório imediato inclui:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Uso de muletas por 2-4 semanas</li>
              <li>Joelheira imobilizadora (primeiras semanas)</li>
              <li>Crioterapia (gelo) para controle de edema</li>
              <li>Medicação analgésica e anti-inflamatória</li>
              <li>Início da fisioterapia já na primeira semana</li>
            </ul>
          </section>

          <section>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-sm font-semibold mb-2">⚠️ Importante</p>
              <p className="text-sm text-gray-700">
                A escolha da técnica e do enxerto deve ser discutida com seu cirurgião ortopedista, levando em conta sua idade, nível de atividade, objetivos e anatomia do joelho.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}