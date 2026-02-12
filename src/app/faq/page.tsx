export default function FAQ() {
  const faqs = [
    {
      pergunta: 'Quanto tempo dura a cirurgia?',
      resposta: 'A cirurgia de reconstrução do LCA geralmente dura entre 1 e 2 horas, dependendo da complexidade do caso e se há lesões associadas (menisco, cartilagem).'
    },
    {
      pergunta: 'A cirurgia dói muito?',
      resposta: 'A dor pós-operatória é moderada e geralmente bem controlada com medicação. O desconforto maior ocorre nos primeiros 3-5 dias. Após 2 semanas, a maioria dos pacientes já tem dor mínima.'
    },
    {
      pergunta: 'Quando posso voltar a trabalhar?',
      resposta: 'Depende da sua profissão. Trabalhos de escritório: 1-2 semanas. Trabalhos que exigem ficar em pé: 4-6 semanas. Trabalhos físicos pesados: 3-4 meses.'
    },
    {
      pergunta: 'Quanto custa a cirurgia?',
      resposta: 'No Brasil, via plano de saúde: coberto. Particular: R$ 15.000 a R$ 40.000 (varia conforme hospital e cirurgião). Nos EUA: US$ 20.000 a US$ 50.000.'
    },
    {
      pergunta: 'Vou poder voltar a praticar esportes?',
      resposta: 'Sim! 85-95% dos pacientes retornam ao esporte no mesmo nível pré-lesão. O retorno geralmente ocorre entre 9-12 meses após a cirurgia, seguindo critérios objetivos de reabilitação.'
    },
    {
      pergunta: 'Qual enxerto é melhor?',
      resposta: 'Não há consenso absoluto. Tendão patelar: maior resistência, preferido por atletas de contato. Flexores (ST/G): menos dor pós-op. Aloenxerto: sem morbidade doadora. Seu cirurgião te ajudará a escolher.'
    },
    {
      pergunta: 'Posso romper o LCA novamente?',
      resposta: 'O risco de re-ruptura é de 5-15%, mais comum em jovens (<25 anos) que retornam precocemente (&lt;9 meses). Seguir o protocolo de reabilitação reduz drasticamente esse risco.'
    },
    {
      pergunta: 'Preciso fazer fisioterapia por quanto tempo?',
      resposta: 'Fisioterapia formal: 3-6 meses, 2-3x por semana. Exercícios em casa: até 12 meses. A fisioterapia é TÃO importante quanto a cirurgia para o sucesso do tratamento.'
    },
    {
      pergunta: 'O joelho ficará 100% normal?',
      resposta: 'A maioria dos pacientes (85-90%) fica satisfeita e não sente diferença. Cerca de 10-15% podem ter limitações leves ou sensação de "diferente". Raramente há incapacidade significativa.'
    },
    {
      pergunta: 'Quando posso dirigir?',
      resposta: 'Joelho esquerdo: 1-2 semanas. Joelho direito: 4-6 semanas (quando conseguir freada de emergência sem hesitação). Sempre consulte seu médico antes de voltar a dirigir.'
    },
    {
      pergunta: 'Posso tratar sem cirurgia?',
      resposta: 'Em alguns casos sim (pacientes sedentários, idade avançada, ruptura parcial). Mas atletas e pessoas ativas geralmente precisam da cirurgia para retornar às atividades e evitar artrose precoce.'
    },
    {
      pergunta: 'Vou desenvolver artrose?',
      resposta: 'O risco existe, mas é MENOR com a cirurgia do que sem. Aproximadamente 50% desenvolvem algum grau de artrose em 10-20 anos, mas geralmente leve. A reabilitação adequada e controle de peso ajudam a minimizar.'
    },
    {
      pergunta: 'Quanto tempo fico internado?',
      resposta: 'A maioria recebe alta no mesmo dia (cirurgia ambulatorial) ou após 1 noite. Internações prolongadas são raras.'
    },
    {
      pergunta: 'Posso fazer a cirurgia pelo SUS?',
      resposta: 'Sim, mas a fila pode ser longa (6 meses a 2 anos dependendo da região). O ideal é operar até 6 meses após a lesão para melhores resultados.'
    },
    {
      pergunta: 'Preciso de acompanhante?',
      resposta: 'Sim, é obrigatório ter um acompanhante maior de 18 anos no dia da cirurgia e nos primeiros 2-3 dias em casa.'
    },
  ];

  return (
    <div className="py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Perguntas Frequentes</h1>
        <p className="text-center text-gray-600 mb-12">
          Respostas para as dúvidas mais comuns sobre cirurgia de LCA
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white p-6 rounded-lg shadow-md group">
              <summary className="font-bold text-lg cursor-pointer flex justify-between items-center">
                <span>{faq.pergunta}</span>
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                {faq.resposta}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 border-l-4 border-blue-400 p-6">
          <p className="text-sm font-semibold mb-2">💬 Não encontrou sua resposta?</p>
          <p className="text-sm text-gray-700">
            Consulte seu médico ortopedista ou cirurgião do joelho. Cada caso é único e merece avaliação individualizada. As informações aqui são orientativas e não substituem consulta médica.
          </p>
        </div>
      </div>
    </div>
  )
}