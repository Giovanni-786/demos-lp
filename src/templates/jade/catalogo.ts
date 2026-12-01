// Catálogo do estilo "jade": textos dos serviços e treinamentos de saúde e segurança
// do trabalho. Cada item que a clínica lista no JSON (`servicos`, `treinamentos`) e que
// casa com um item daqui ganha página própria em /servicos/<slug>/ ou /treinamentos/<slug>/.
// Textos genéricos e verdadeiros para qualquer clínica de SST: explicam o exame, o
// programa ou a norma, sem prometer prazo, preço ou estrutura da clínica.
// Formato do `corpo`: "## " abre um subtítulo, "- " é item de lista (itens seguidos
// formam uma lista) e o resto é parágrafo. **trecho** vira negrito.
// `icone` é uma chave do mapa de ícones do JadeSite.astro (o prune_assets.py só lê
// caminhos literais nos .astro, por isso nenhum caminho de imagem aqui).

export type Icone =
  | 'aso' | 'pcmso' | 'pgr' | 'ppp' | 'ltca' | 'pcmat' | 'lab' | 'romberg' | 'audio' | 'olho'
  | 'ecg' | 'psico' | 'pulmao' | 'raio' | 'eeg' | 'tox'
  | 'nr10' | 'fogo' | 'epi' | 'altura' | 'confinado' | 'cipa';

export interface ItemCatalogo {
  slug: string;
  // título da página (h1)
  titulo: string;
  // título nos cards e menus
  curto: string;
  // uma linha sobre o item nas listas
  linha: string;
  // outras formas como a clínica pode escrever o item no JSON
  nomes: string[];
  icone: Icone;
  // h2 de abertura do artigo
  pergunta: string;
  // parágrafo de abertura (com letra capitular)
  resumo: string;
  corpo: string[];
}

export const SERVICOS: ItemCatalogo[] = [
  {
    slug: 'pgr-programa-de-gerenciamento-de-riscos',
    titulo: 'PGR – Programa de Gerenciamento de Riscos',
    curto: 'PGR (Programa de Gerenciamento de Riscos)',
    linha: "Inventário de riscos e plano de ação de cada função, pela NR-1.",
    nomes: ['PGR', 'Programa de Gerenciamento de Riscos', 'GRO'],
    icone: 'pgr',
    pergunta: 'O que é o PGR?',
    resumo:
      'O Programa de Gerenciamento de Riscos é o documento que organiza a prevenção de acidentes e doenças na empresa. Previsto na NR-1, ele substituiu o antigo PPRA e reúne, em um só lugar, os riscos de cada atividade e as medidas para controlá-los.',
    corpo: [
      'O PGR materializa o Gerenciamento de Riscos Ocupacionais (GRO): identifica os perigos, avalia os riscos e define o que será feito para eliminar, reduzir ou controlar cada um deles.',
      '## O que o PGR precisa ter',
      '- **Inventário de riscos:** levantamento dos riscos físicos, químicos, biológicos, ergonômicos e de acidentes de cada setor e função;',
      '- **Plano de ação:** medidas de prevenção, responsáveis e cronograma de implantação;',
      '- Critérios de avaliação e acompanhamento das medidas adotadas;',
      '- Preparação para emergências.',
      'Desde a atualização da NR-1, o inventário também deve considerar os fatores de risco psicossociais relacionados ao trabalho, como sobrecarga, metas excessivas e conflitos.',
      '## Quem precisa do PGR',
      'Toda empresa com empregados regidos pela CLT. Microempreendedores individuais e microempresas e empresas de pequeno porte de grau de risco 1 e 2 sem exposição a agentes físicos, químicos ou biológicos podem ser dispensados de elaborar o programa, desde que cumpram as condições previstas na norma.',
      '## Revisão',
      'O programa deve ser revisto pelo menos a cada dois anos e sempre que houver mudança nos processos, nas instalações ou nas funções, depois de acidentes ou doenças do trabalho e quando as medidas de controle não funcionarem como esperado.',
      'O PGR é a base para o PCMSO: é a partir dos riscos inventariados que o médico do trabalho define os exames de cada função.',
    ],
  },
  {
    slug: 'pcmso-programa-de-controle-medico-de-saude-ocupacional',
    titulo: 'PCMSO – Programa de Controle Médico de Saúde Ocupacional',
    curto: 'PCMSO – Programa de Controle Médico de Saúde Ocupacional',
    linha: "Os exames de cada função e a sua periodicidade, pela NR-7.",
    nomes: ['PCMSO', 'Programa de Controle Médico de Saúde Ocupacional', 'NR-7', 'NR7'],
    icone: 'pcmso',
    pergunta: 'O que é o PCMSO?',
    resumo:
      'O Programa de Controle Médico de Saúde Ocupacional, previsto na NR-7, define como a empresa vai acompanhar a saúde dos seus trabalhadores. Ele é elaborado por um médico do trabalho a partir dos riscos identificados no PGR.',
    corpo: [
      'O objetivo do PCMSO é prevenir, rastrear e diagnosticar cedo as doenças relacionadas ao trabalho, inclusive as que ainda não apresentam sintomas.',
      '## O que o programa estabelece',
      '- Os exames clínicos e complementares de cada função, de acordo com os riscos a que o trabalhador está exposto;',
      '- A periodicidade de cada exame;',
      '- Os exames ocupacionais obrigatórios: admissional, periódico, de retorno ao trabalho, de mudança de risco ocupacional e demissional;',
      '- A emissão do ASO (Atestado de Saúde Ocupacional) em cada um desses exames.',
      '## Relatório analítico',
      'Todo ano, o médico responsável elabora o relatório analítico do programa, com o número de exames realizados, os resultados alterados e as medidas recomendadas. Esse relatório orienta a revisão do PGR e do próprio PCMSO.',
      '## Quem precisa',
      'Todas as empresas com empregados registrados. A norma prevê situações de dispensa para microempresas e empresas de pequeno porte de grau de risco 1 e 2 que declarem não ter exposição a agentes físicos, químicos, biológicos ou riscos ergonômicos, mas os exames ocupacionais continuam obrigatórios.',
    ],
  },
  {
    slug: 'ppp-perfil-profissiografico-previdenciario',
    titulo: 'PPP – Perfil Profissiográfico Previdenciário',
    curto: 'P.P.P – Perfil Profissiográfico Previdenciário',
    linha: "O histórico de exposição do trabalhador, enviado pelo eSocial.",
    nomes: ['PPP', 'P.P.P', 'Perfil Profissiográfico Previdenciário'],
    icone: 'ppp',
    pergunta: 'O que é o PPP?',
    resumo:
      'O Perfil Profissiográfico Previdenciário é o histórico do trabalhador na empresa: reúne dados administrativos, os riscos a que ele esteve exposto e os resultados da monitoração biológica durante todo o período de trabalho.',
    corpo: [
      'Exigido pelo artigo 58 da Lei 8.213/91, o PPP é o documento que o INSS usa para analisar pedidos de aposentadoria especial.',
      '## Para que serve',
      '- Comprovar as condições de trabalho para a concessão de benefícios previdenciários, em especial a aposentadoria especial;',
      '- Garantir ao trabalhador uma prova das condições em que trabalhou;',
      '- Dar à empresa um registro organizado das exposições ao longo dos anos, o que ajuda a evitar ações judiciais indevidas.',
      '## PPP eletrônico',
      'Desde 2023, o PPP passou a ser emitido em meio eletrônico, a partir das informações que a empresa envia ao eSocial. Por isso, os dados de exposição a agentes nocivos precisam estar corretos e atualizados.',
      '## De onde vêm as informações',
      'Os registros ambientais do PPP saem do LTCAT, e os dados de saúde, dos exames previstos no PCMSO. Manter esses documentos em dia é o que garante um PPP correto.',
    ],
  },
  {
    slug: 'ltcat-laudo-tecnico-das-condicoes-ambientais-do-trabalho',
    titulo: 'LTCAT – Laudo Técnico das Condições Ambientais do Trabalho',
    curto: 'L.T.C.A.T – Laudo Técnico das Condições Ambientais do Trabalho',
    linha: "O laudo dos agentes nocivos, base da aposentadoria especial.",
    nomes: [
      'LTCAT',
      'LTCA',
      'L.T.C.A',
      'L.T.C.A.T',
      'Laudo Técnico das Condições Ambientais do Trabalho',
      'Laudo Técnico das Condições do Ambiente de Trabalho',
    ],
    icone: 'ltca',
    pergunta: 'O que é o LTCAT?',
    resumo:
      'O Laudo Técnico das Condições Ambientais do Trabalho registra a exposição dos trabalhadores a agentes nocivos à saúde. Diferente do PGR, ele não é um programa de prevenção: é um documento previdenciário.',
    corpo: [
      'É com base no LTCAT que se verifica se uma atividade dá direito à aposentadoria especial, e é dele que saem os registros ambientais do PPP e as informações de exposição enviadas ao eSocial.',
      '## Quando elaborar',
      'Sempre que houver atividades com possível exposição a agentes físicos, químicos ou biológicos prejudiciais à saúde, como ruído, calor, poeiras, produtos químicos e agentes infecciosos.',
      '## Quem pode elaborar',
      'Pela Lei 8.213/91, o LTCAT deve ser assinado por médico do trabalho ou engenheiro de segurança do trabalho.',
      '## Validade',
      'O laudo não tem prazo de validade fixo, mas precisa ser atualizado sempre que mudarem o ambiente, os processos, os equipamentos ou os agentes a que os trabalhadores estão expostos. Ele deve ficar disponível na empresa para a fiscalização.',
      'O LTCAT não substitui o PGR nem o PCMSO: os programas são exigidos pelas Normas Regulamentadoras, e o laudo, pela legislação previdenciária.',
    ],
  },
  {
    slug: 'pgr-da-construcao-civil-pcmat',
    titulo: 'PGR da Construção Civil (antigo PCMAT)',
    curto: 'PGR da Construção Civil (antigo PCMAT)',
    linha: "O programa de riscos dos canteiros de obra, pela NR-18.",
    nomes: [
      'PCMAT',
      'PGR da Construção Civil',
      'PGR da construção',
      'Programa de Condições e Meio Ambiente de Trabalho na Indústria da Construção',
    ],
    icone: 'pcmat',
    pergunta: 'O que mudou do PCMAT para o PGR da construção?',
    resumo:
      'Com a atualização da NR-18, o PCMAT deu lugar ao Programa de Gerenciamento de Riscos dos canteiros de obras. O objetivo continua o mesmo: antecipar os riscos de cada etapa da obra e definir como controlá-los.',
    corpo: [
      'O PGR da construção segue as regras gerais da NR-1 e inclui as exigências específicas da NR-18 para canteiros de obras e frentes de trabalho.',
      '## O que o programa deve conter',
      '- Inventário de riscos de cada fase da obra;',
      '- Plano de ação com as medidas de proteção coletiva e individual;',
      '- Projeto das áreas de vivência do canteiro;',
      '- Projetos das proteções coletivas e dos sistemas de proteção contra quedas, quando houver;',
      '- Relação dos equipamentos de proteção individual e suas especificações.',
      '## Quem elabora',
      'O programa deve ser elaborado por profissional legalmente habilitado em segurança do trabalho. A norma admite profissional qualificado em segurança do trabalho em obras menores, nos limites que ela define.',
      '## Integração com o PCMSO',
      'Os riscos levantados no programa orientam os exames do PCMSO dos trabalhadores da obra, como os exigidos para trabalho em altura e em espaços confinados.',
    ],
  },
  {
    slug: 'exames-laboratoriais',
    titulo: 'Exames Laboratoriais',
    curto: 'Exames Laboratoriais',
    linha: "Sangue, urina e indicadores biológicos de exposição a químicos.",
    nomes: ['Exames Laboratoriais', 'Exames de laboratório', 'Laboratório', 'Exames de sangue'],
    icone: 'lab',
    pergunta: 'Para que servem os exames laboratoriais na saúde ocupacional?',
    resumo:
      'Os exames laboratoriais complementam a avaliação clínica do trabalhador. Eles ajudam a identificar alterações de saúde antes que apareçam sintomas e a acompanhar a exposição a agentes químicos no trabalho.',
    corpo: [
      'Quais exames cada trabalhador faz é definido pelo médico responsável pelo PCMSO, de acordo com os riscos da função.',
      '## Exames mais solicitados',
      '- Hemograma completo e reticulócitos;',
      '- Glicemia;',
      '- Colesterol total e frações;',
      '- Ácido úrico, ureia e creatinina;',
      '- TGO, TGP e gama GT;',
      '- Urina tipo I;',
      '- Sorologias, como hepatites A, B e C, VDRL e toxoplasmose;',
      '- Coprocultura e parasitológico, para quem manipula alimentos.',
      '## Monitoração biológica',
      'Para quem trabalha exposto a determinadas substâncias, a NR-7 prevê indicadores biológicos de exposição, como chumbo no sangue e ácidos hipúrico, metil-hipúrico e trans,trans-mucônico na urina. Esses exames mostram se a exposição está dentro dos limites seguros.',
      '## Preparo',
      'Alguns exames pedem jejum ou cuidados na coleta. As orientações de preparo são informadas no agendamento.',
    ],
  },
  {
    slug: 'teste-de-romberg-teste-de-equilibrio',
    titulo: 'Teste de Romberg (Teste de Equilíbrio)',
    curto: 'Teste de Romberg (teste de equilíbrio)',
    linha: "O equilíbrio de quem trabalha com risco de queda.",
    nomes: ['Teste de Romberg', 'Romberg', 'Teste de equilíbrio'],
    icone: 'romberg',
    pergunta: 'O que é o teste de Romberg?',
    resumo:
      'O teste de Romberg é uma avaliação clínica simples que verifica o equilíbrio estático, isto é, a capacidade de se manter em pé e parado sem oscilar.',
    corpo: [
      'O equilíbrio depende de três sistemas que trabalham juntos: o vestibular, no ouvido interno, que percebe a posição da cabeça; o proprioceptivo, que informa a posição do corpo; e o visual.',
      '## Como é feito',
      'O trabalhador fica em pé, com os pés juntos e os braços ao lado do corpo, primeiro de olhos abertos e depois de olhos fechados. O examinador observa se há oscilação ou perda de equilíbrio. É rápido, indolor e não exige preparo.',
      '## Quando é indicado',
      'Na saúde ocupacional, o teste é usado para avaliar quem vai trabalhar em situações com risco de queda, como trabalho em altura, em plataformas e em espaços confinados. O resultado ajuda o médico a definir a aptidão para a função no ASO.',
    ],
  },
  {
    slug: 'audiometria',
    titulo: 'Audiometria',
    curto: 'Audiometria',
    linha: "Em cabine acústica, depois de 14 horas de repouso auditivo.",
    nomes: ['Audiometria', 'Exame audiométrico', 'Audiometria ocupacional'],
    icone: 'audio',
    pergunta: 'O que é a audiometria?',
    resumo:
      'A audiometria avalia a capacidade auditiva e identifica perdas de audição, inclusive as causadas pela exposição ao ruído no trabalho. É um exame indolor e não invasivo.',
    corpo: [
      '## Como é feita',
      'Dentro de uma cabine acústica, o trabalhador usa fones de ouvido e sinaliza cada vez que ouve um som. O exame mede os menores sons percebidos em diferentes frequências e, em algumas etapas, a compreensão de palavras.',
      '## Preparo',
      'É preciso fazer **repouso auditivo de pelo menos 14 horas** antes do exame, evitando ambientes ruidosos e o uso de fones de ouvido em volume alto.',
      '## Quem deve fazer',
      'Pela NR-7, trabalhadores expostos a ruído acima dos níveis de ação fazem a audiometria:',
      '- na admissão;',
      '- seis meses depois da admissão;',
      '- a cada ano, a partir daí;',
      '- no desligamento.',
      'O acompanhamento permite perceber cedo qualquer alteração e reforçar as medidas de proteção auditiva antes que a perda se agrave.',
    ],
  },
  {
    slug: 'aso-atestado-de-saude-ocupacional',
    titulo: 'ASO – Atestado de Saúde Ocupacional',
    curto: 'ASO – Atestado de Saúde Ocupacional',
    linha: "Admissional, periódico, de retorno, de mudança de risco e demissional.",
    nomes: ['ASO', 'Atestado de Saúde Ocupacional', 'Exame admissional', 'Exames ocupacionais', 'Exame ocupacional'],
    icone: 'aso',
    pergunta: 'O que é o ASO?',
    resumo:
      'O Atestado de Saúde Ocupacional é o documento emitido pelo médico ao final de cada exame ocupacional. Ele informa se o trabalhador está apto ou inapto para a função, considerando os riscos a que estará exposto.',
    corpo: [
      'Estar apto não significa não ter nenhuma doença, e sim estar em condições de exercer aquela atividade com segurança. Da mesma forma, inapto significa apenas que a pessoa não deve exercer aquela função naquele momento.',
      'Os exames de cada ASO seguem o que está definido no PCMSO da empresa.',
      '## ASO admissional',
      'Feito antes de o trabalhador começar a exercer a função. Confirma que ele está apto para a atividade para a qual está sendo contratado.',
      '## ASO periódico',
      'Acompanha a saúde do trabalhador ao longo do contrato. A periodicidade depende dos riscos da função e do critério do médico responsável pelo PCMSO: em geral, é anual ou a cada dois anos.',
      '## ASO de retorno ao trabalho',
      'Obrigatório antes da volta ao trabalho após afastamento de 30 dias ou mais por doença ou acidente, relacionado ou não ao trabalho.',
      '## ASO de mudança de risco ocupacional',
      'Feito antes de o trabalhador assumir uma atividade que o exponha a riscos diferentes dos que tinha antes.',
      '## ASO demissional',
      'Realizado no desligamento. Pode ser dispensado se o último exame ocupacional tiver sido feito dentro do prazo previsto na NR-7, que varia conforme o grau de risco da empresa.',
    ],
  },
  {
    slug: 'radiografia',
    titulo: 'Radiografia',
    curto: 'Radiografia',
    linha: "Raio X de tórax no padrão OIT e de ossos e coluna.",
    nomes: ['Radiografia', 'Raio X', 'Raio-X', 'RX', 'Raio X de tórax'],
    icone: 'raio',
    pergunta: 'Para que serve a radiografia na saúde ocupacional?',
    resumo:
      'A radiografia, ou raio X, é um exame de imagem rápido e indolor. Na medicina do trabalho, a mais solicitada é a radiografia de tórax, que acompanha a saúde dos pulmões de quem trabalha exposto a poeiras.',
    corpo: [
      '## Radiografia de tórax no padrão OIT',
      'Para trabalhadores expostos a poeiras minerais, como sílica e asbesto, a NR-7 prevê radiografias de tórax interpretadas segundo a classificação da Organização Internacional do Trabalho (OIT). O objetivo é identificar cedo as pneumoconioses, doenças pulmonares causadas pela inalação dessas poeiras.',
      'A periodicidade depende do agente e do tempo de exposição e é definida no PCMSO.',
      '## Outras indicações',
      'O raio X também é usado para avaliar ossos e articulações, como em suspeitas de:',
      '- fraturas e fissuras;',
      '- entorses e lesões por esforço;',
      '- alterações posturais e da coluna.',
      'O exame usa uma dose baixa de radiação e não exige preparo na maioria dos casos. Gestantes devem avisar antes da realização.',
    ],
  },
  {
    slug: 'espirometria',
    titulo: 'Espirometria',
    curto: 'Espirometria',
    linha: "O exame do sopro, para quem trabalha exposto a poeiras.",
    nomes: ['Espirometria', 'Prova de função pulmonar', 'Exame de sopro'],
    icone: 'pulmao',
    pergunta: 'O que é a espirometria?',
    resumo:
      'A espirometria, conhecida como exame do sopro, mede o volume de ar que os pulmões conseguem mobilizar e a velocidade com que ele é expirado. É um exame simples e não invasivo.',
    corpo: [
      '## Como é feita',
      'O trabalhador sopra com força em um bocal ligado ao espirômetro, seguindo as orientações do examinador. A manobra é repetida algumas vezes para garantir um resultado confiável.',
      '## Quem deve fazer',
      'Na saúde ocupacional, a espirometria acompanha quem trabalha exposto a poeiras, fumos, névoas e produtos químicos que podem afetar a respiração. Ela também é pedida para funções que exigem esforço físico ou uso de respiradores.',
      'A NR-7 prevê o exame, junto com a radiografia de tórax, para trabalhadores expostos a poeiras minerais.',
      '## Preparo',
      '- Não fumar por pelo menos uma hora antes;',
      '- Evitar refeições pesadas e bebidas com cafeína pouco antes do exame;',
      '- Informar o uso de medicamentos para asma ou bronquite.',
    ],
  },
  {
    slug: 'avaliacao-psicossocial-e-psicologica',
    titulo: 'Avaliação Psicossocial e Psicológica',
    curto: 'Avaliação Psicossocial e Psicológica',
    linha: "A aptidão emocional para trabalho em altura e em espaço confinado.",
    nomes: ['Avaliação Psicossocial', 'Avaliação Psicológica', 'Avaliação Psicossocial e Psicológica', 'Psicossocial'],
    icone: 'psico',
    pergunta: 'Por que sua empresa precisa da avaliação psicossocial?',
    resumo:
      'A avaliação psicossocial verifica se o trabalhador tem condições emocionais e cognitivas para exercer atividades de risco elevado, em que um momento de desatenção pode causar acidentes graves.',
    corpo: [
      'As normas de trabalho em altura (NR-35) e em espaços confinados (NR-33) exigem que a aptidão do trabalhador considere os fatores psicossociais. A avaliação também é indicada para eletricistas, operadores de máquinas e motoristas.',
      '## O que é avaliado',
      '- Atenção e concentração;',
      '- Controle emocional e reação ao estresse;',
      '- Percepção de risco e tomada de decisão;',
      '- Sinais de sofrimento psíquico ou uso de substâncias que comprometam a segurança.',
      '## Como é feita',
      'A avaliação é conduzida por psicólogo, com entrevista, testes e questionários, a pedido do médico responsável pelo PCMSO. O resultado ajuda o médico a definir a aptidão no ASO.',
      '## Riscos psicossociais na NR-1',
      'Com a atualização da NR-1, os fatores de risco psicossociais do trabalho também passaram a fazer parte do gerenciamento de riscos da empresa. A avaliação dos trabalhadores complementa esse olhar sobre a organização do trabalho.',
    ],
  },
  {
    slug: 'eletrocardiograma',
    titulo: 'Eletrocardiograma',
    curto: 'Eletrocardiograma',
    linha: "A atividade elétrica do coração, sem jejum e sem dor.",
    nomes: ['Eletrocardiograma', 'ECG', 'Eletrocardiografia'],
    icone: 'ecg',
    pergunta: 'O que é o eletrocardiograma e para que serve?',
    resumo:
      'O eletrocardiograma, ou ECG, registra a atividade elétrica do coração por meio de eletrodos colocados na pele. Mostra o ritmo e a frequência dos batimentos em poucos minutos, sem dor.',
    corpo: [
      'É um exame básico de avaliação cardiovascular que pode indicar, entre outras alterações:',
      '- arritmias, com batimentos acelerados, lentos ou irregulares;',
      '- distúrbios na condução elétrica do coração;',
      '- sinais de sobrecarga ou aumento das cavidades cardíacas;',
      '- sinais de isquemia ou de infarto prévio.',
      '## Quando é pedido na saúde ocupacional',
      'O ECG costuma fazer parte dos exames de quem exerce atividades que exigem esforço físico ou em que um mal súbito pode causar acidentes, como trabalho em altura, em espaços confinados, com eletricidade e na condução de veículos.',
      '## Preparo',
      'Não exige jejum. Recomenda-se ir com roupa que facilite o acesso ao tórax e evitar cremes ou óleos na pele no dia do exame.',
    ],
  },
  {
    slug: 'acuidade-visual',
    titulo: 'Acuidade Visual',
    curto: 'Acuidade Visual',
    linha: "A nitidez da visão, com a tabela de Snellen.",
    nomes: ['Acuidade Visual', 'Teste de acuidade visual', 'Exame de vista', 'Exame oftalmológico'],
    icone: 'olho',
    pergunta: 'O que é o teste de acuidade visual?',
    resumo:
      'O teste de acuidade visual mede a nitidez com que uma pessoa enxerga, ou seja, a capacidade de distinguir formas e detalhes a uma determinada distância.',
    corpo: [
      '## Como é feito',
      'O método mais usado é a tabela de Snellen: o trabalhador lê letras ou símbolos de tamanhos decrescentes, com um olho de cada vez, a uma distância padronizada. Quem usa óculos ou lentes faz o teste com eles.',
      'Também podem ser avaliadas a visão de perto e a percepção de cores, conforme a função.',
      '## Quando é indicado',
      'Na saúde ocupacional, o teste faz parte dos exames de funções em que a boa visão é essencial para a segurança, como:',
      '- motoristas e operadores de empilhadeiras e máquinas;',
      '- trabalho em altura e com eletricidade;',
      '- atividades de inspeção, controle de qualidade e trabalho prolongado em telas.',
      'Se o resultado indicar alteração, o trabalhador é orientado a procurar um oftalmologista.',
    ],
  },
  {
    slug: 'toxicologico',
    titulo: 'Exame Toxicológico',
    curto: 'Toxicológico',
    linha: "Larga janela de detecção, para motoristas das categorias C, D e E.",
    nomes: ['Toxicológico', 'Exame toxicológico', 'Toxicologico'],
    icone: 'tox',
    pergunta: 'O que é o exame toxicológico?',
    resumo:
      'O exame toxicológico de larga janela de detecção identifica o consumo de substâncias psicoativas nos últimos meses, a partir de uma amostra de cabelo ou pelos. A coleta é rápida e indolor.',
    corpo: [
      '## Quem precisa fazer',
      'Pela CLT e pela Lei 13.103/2015, o exame é obrigatório na admissão e no desligamento de motoristas profissionais de veículos de carga e de passageiros. Ele também é exigido de motoristas das categorias C, D e E para obter e renovar a CNH.',
      '## O que é detectado',
      '- maconha e derivados;',
      '- cocaína e derivados, como o crack;',
      '- opiáceos, como morfina e heroína;',
      '- anfetaminas, metanfetaminas e ecstasy.',
      'O exame não identifica bebidas alcoólicas.',
      '## Preparo',
      'Não há preparo obrigatório. Tinturas, alisamentos, xampus e outros produtos não alteram o resultado. A análise é feita por laboratório credenciado, com garantia de contraprova e de sigilo do resultado.',
    ],
  },
  {
    slug: 'eletroencefalograma-eeg',
    titulo: 'Eletroencefalograma (EEG)',
    curto: 'Eletroencefalograma (EEG)',
    linha: "A atividade elétrica do cérebro, para funções de risco.",
    nomes: ['Eletroencefalograma', 'EEG', 'Eletroencefalograma (EEG)'],
    icone: 'eeg',
    pergunta: 'O que é o eletroencefalograma?',
    resumo:
      'O eletroencefalograma registra a atividade elétrica do cérebro por meio de eletrodos colocados no couro cabeludo. É indolor e não invasivo.',
    corpo: [
      'Na saúde ocupacional, o EEG ajuda a identificar alterações que possam causar perda súbita de consciência, como crises epilépticas, em quem exerce funções de risco: trabalho em altura, com eletricidade, em espaços confinados, operação de máquinas e direção de veículos.',
      '## Como é feito',
      'Os eletrodos são fixados com uma pasta condutora e o registro é feito com o paciente acordado e relaxado. Durante o exame podem ser feitas provas de ativação, como respirar fundo e rápido por alguns minutos e olhar para uma luz que pisca.',
      'O traçado é analisado por médico especialista, que emite o laudo.',
      '## Preparo',
      '- Ir com o cabelo limpo e seco, sem creme, óleo, gel ou spray;',
      '- Estar alimentado;',
      '- Seguir as orientações sobre sono e medicamentos informadas no agendamento.',
    ],
  },
];

export const TREINAMENTOS: ItemCatalogo[] = [
  {
    slug: 'eletricidade-nr-10',
    titulo: 'Segurança em Eletricidade – NR-10',
    curto: 'Eletricidade NR-10',
    linha: "Curso básico de 40 horas e complementar SEP, com reciclagem a cada dois anos.",
    nomes: ['NR-10', 'NR10', 'Eletricidade NR-10', 'Eletricidade', 'Segurança em eletricidade'],
    icone: 'nr10',
    pergunta: 'Para quem é o treinamento de NR-10?',
    resumo:
      'A NR-10 estabelece os requisitos de segurança para quem trabalha em instalações elétricas ou nas proximidades delas. O treinamento é obrigatório para todos os trabalhadores autorizados a intervir nessas instalações.',
    corpo: [
      '## Quem pode trabalhar com eletricidade',
      'A norma só permite intervenções em instalações elétricas por trabalhadores **autorizados** pela empresa, que podem ser:',
      '- **qualificados:** com curso específico na área elétrica reconhecido pelo sistema oficial de ensino;',
      '- **habilitados:** qualificados e com registro no conselho de classe;',
      '- **capacitados:** treinados sob orientação e responsabilidade de profissional habilitado e autorizado.',
      '## Cursos',
      '- **Básico:** carga mínima de 40 horas, com riscos elétricos, medidas de controle, primeiros socorros e combate a incêndios;',
      '- **Complementar (SEP):** mais 40 horas para quem trabalha no Sistema Elétrico de Potência ou perto dele;',
      '- **Reciclagem:** a cada dois anos e sempre que houver troca de função ou de empresa, retorno de afastamento superior a três meses ou mudança relevante nas instalações.',
      'Os trabalhadores autorizados também devem passar por exame de saúde compatível com a atividade, conforme a NR-7, registrado no prontuário médico.',
    ],
  },
  {
    slug: 'brigada-de-incendio',
    titulo: 'Brigada de Incêndio',
    curto: 'Brigada de Incêndio',
    linha: "Prevenção, combate a princípio de incêndio, abandono de área e primeiros socorros.",
    nomes: ['Brigada de Incêndio', 'Brigada de emergência', 'Brigada'],
    icone: 'fogo',
    pergunta: 'O que é a brigada de incêndio?',
    resumo:
      'A brigada de incêndio é o grupo de pessoas da própria empresa treinado para agir nos primeiros minutos de uma emergência, até a chegada do Corpo de Bombeiros.',
    corpo: [
      'A formação segue a norma ABNT NBR 14276 e as instruções técnicas do Corpo de Bombeiros de cada estado, que definem quantos brigadistas a empresa precisa e a carga horária do curso, de acordo com a área, a ocupação e o risco da edificação.',
      '## A atuação da brigada',
      '- **Prevenção:** inspeção de extintores, hidrantes, rotas de fuga e saídas de emergência;',
      '- **Combate ao princípio de incêndio:** uso correto de extintores e hidrantes;',
      '- **Abandono de área:** condução das pessoas pelas rotas de fuga até o ponto de encontro;',
      '- **Primeiros socorros:** atendimento às vítimas até a chegada do socorro especializado.',
      '## Treinamento',
      'O curso tem parte teórica e prática, com exercícios de combate ao fogo e de abandono de área. A brigada deve ser reciclada periodicamente, conforme a instrução técnica aplicável, e participar de simulados.',
    ],
  },
  {
    slug: 'equipamento-de-protecao-individual-epi',
    titulo: 'Equipamento de Proteção Individual – EPI',
    curto: 'Equipamento de Proteção Individual – EPI',
    linha: "Uso, ajuste, guarda e conservação de cada equipamento de proteção.",
    nomes: ['EPI', 'Equipamento de Proteção Individual', 'NR-6', 'NR6'],
    icone: 'epi',
    pergunta: 'Por que treinar a equipe para o uso de EPI?',
    resumo:
      'A NR-6 determina que o empregador forneça gratuitamente o EPI adequado ao risco de cada atividade e oriente e treine os trabalhadores sobre o uso, a guarda e a conservação dos equipamentos.',
    corpo: [
      'O EPI deve ser usado quando as medidas de proteção coletiva não eliminam totalmente o risco, enquanto essas medidas estão sendo implantadas e em situações de emergência.',
      '## Responsabilidades do empregador',
      '- adquirir o EPI adequado ao risco, com Certificado de Aprovação (CA) válido;',
      '- orientar e treinar o trabalhador sobre uso, guarda e conservação;',
      '- exigir o uso;',
      '- substituir imediatamente o equipamento danificado ou extraviado;',
      '- cuidar da higienização e da manutenção periódica;',
      '- registrar o fornecimento em ficha, livro ou sistema eletrônico.',
      '## Responsabilidades do trabalhador',
      '- usar o EPI apenas para a finalidade a que se destina;',
      '- cuidar da guarda e da conservação;',
      '- comunicar qualquer alteração que torne o equipamento impróprio para uso.',
      'O treinamento mostra na prática como vestir, ajustar, inspecionar e guardar cada equipamento, o que aumenta a adesão e reduz acidentes.',
    ],
  },
  {
    slug: 'trabalho-em-altura-nr-35',
    titulo: 'Trabalho em Altura – NR-35',
    curto: 'Trabalho em Altura (NR-35)',
    linha: "Teórico e prático de 8 horas, com reciclagem a cada dois anos.",
    nomes: ['Trabalho em Altura', 'Trabalho de Altura', 'NR-35', 'NR35', 'Trabalho em Altura (NR-35)', 'Trabalho de Altura (NR-35)'],
    icone: 'altura',
    pergunta: 'O que diz a NR-35 sobre trabalho em altura?',
    resumo:
      'A NR-35 considera trabalho em altura toda atividade executada acima de 2 metros do nível inferior em que haja risco de queda. O empregador deve capacitar os trabalhadores que realizam essas atividades.',
    corpo: [
      '## Capacitação',
      '- **Treinamento inicial:** teórico e prático, com carga mínima de 8 horas;',
      '- **Reciclagem:** a cada dois anos, com 8 horas;',
      '- **Treinamento eventual:** quando mudam os procedimentos ou os equipamentos, após afastamento superior a 90 dias ou na troca de empresa.',
      'O trabalhador também precisa estar apto no ASO para trabalho em altura, com avaliação que considere os fatores psicossociais.',
      '## Análise de risco e permissão de trabalho',
      'Antes de qualquer trabalho em altura, a análise de risco deve considerar o local e o entorno, o isolamento e a sinalização da área, os pontos de ancoragem, o risco de queda de materiais e as condições que impedem a atividade. Atividades não rotineiras exigem Permissão de Trabalho, emitida, aprovada e arquivada conforme a norma.',
      '## Responsabilidades',
      '- **Empregador:** garantir as medidas de proteção, a análise de risco, a permissão de trabalho, os procedimentos operacionais e os equipamentos adequados;',
      '- **Trabalhador:** cumprir os procedimentos, zelar pela própria segurança e pela dos colegas e exercer o direito de recusa diante de risco grave e iminente.',
    ],
  },
  {
    slug: 'espacos-confinados',
    titulo: 'Espaços Confinados – NR-33',
    curto: 'Espaços Confinados',
    linha: "Trabalhador autorizado, vigia e supervisor de entrada, pela NR-33.",
    nomes: ['Espaços Confinados', 'Espaço Confinado', 'NR-33', 'NR33'],
    icone: 'confinado',
    pergunta: 'O que é um espaço confinado?',
    resumo:
      'Espaço confinado é qualquer área não projetada para ocupação humana contínua, com entrada e saída limitadas e ventilação insuficiente, como tanques, silos, galerias, poços e reservatórios. A NR-33 define como trabalhar nesses locais com segurança.',
    corpo: [
      '## Obrigações do empregador',
      '- identificar os espaços confinados do estabelecimento e os riscos de cada um;',
      '- garantir que a entrada só aconteça após a emissão, por escrito, da Permissão de Entrada e Trabalho (PET);',
      '- manter procedimentos de emergência e resgate;',
      '- garantir a capacitação contínua dos trabalhadores;',
      '- interromper qualquer trabalho em caso de suspeita de risco grave e iminente.',
      '## Capacitação',
      '- **Trabalhador autorizado e vigia:** 16 horas;',
      '- **Supervisor de entrada:** 40 horas;',
      '- **Reciclagem:** anual, com 8 horas.',
      'Os trabalhadores que entram em espaços confinados também precisam estar aptos no ASO para essa atividade, com avaliação que considere os fatores psicossociais.',
    ],
  },
  {
    slug: 'cipa',
    titulo: 'CIPA – Comissão Interna de Prevenção de Acidentes e de Assédio',
    curto: 'CIPA',
    linha: "Formação dos membros da comissão, de 8 a 20 horas conforme o grau de risco.",
    nomes: ['CIPA', 'Comissão Interna de Prevenção de Acidentes', 'NR-5', 'NR5', 'CIPA - Comissão Interna de Prevenção de Acidentes e de Assédio'],
    icone: 'cipa',
    pergunta: 'O que é a CIPA e qual é o seu objetivo?',
    resumo:
      'A Comissão Interna de Prevenção de Acidentes e de Assédio, regida pela NR-5, tem como objetivo prevenir acidentes e doenças do trabalho, tornando compatível o trabalho com a preservação da vida e a promoção da saúde. É formada por representantes do empregador e dos empregados.',
    corpo: [
      '## Atribuições da CIPA',
      '- acompanhar o processo de identificação de perigos e avaliação de riscos e o plano de ação do PGR;',
      '- verificar os ambientes e as condições de trabalho em busca de situações de risco;',
      '- participar da análise de acidentes e doenças do trabalho e propor medidas de solução;',
      '- promover ações de prevenção e combate ao assédio sexual e a outras formas de violência no trabalho.',
      '## Obrigações do empregador',
      'Cabe à empresa dar aos membros da CIPA os meios para o desempenho de suas funções, com tempo suficiente para as tarefas previstas no plano de trabalho, e promover o treinamento dos integrantes.',
      '## Treinamento',
      'A carga horária varia conforme o grau de risco do estabelecimento: 8 horas no grau de risco 1, 12 horas no grau 2, 16 horas no grau 3 e 20 horas no grau 4. Empresas desobrigadas de constituir CIPA devem nomear e treinar um representante.',
    ],
  },
];

// Comparação tolerante: sem acento, sem pontuação, sem diferença de maiúsculas.
export const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');

export function encontrar(lista: ItemCatalogo[], nome: string): ItemCatalogo | undefined {
  const alvo = normalizar(nome);
  return lista.find((item) => [item.slug, item.titulo, item.curto, ...item.nomes].some((n) => normalizar(n) === alvo));
}

// Bloco de texto do artigo, a partir do formato compacto do `corpo`.
export type Bloco = { t: 'p' | 'h2'; texto: string } | { t: 'ul'; itens: string[] };

export function blocos(corpo: string[]): Bloco[] {
  const saida: Bloco[] = [];
  for (const linha of corpo) {
    if (linha.startsWith('## ')) saida.push({ t: 'h2', texto: linha.slice(3) });
    else if (linha.startsWith('- ')) {
      const ultimo = saida[saida.length - 1];
      if (ultimo && ultimo.t === 'ul') ultimo.itens.push(linha.slice(2));
      else saida.push({ t: 'ul', itens: [linha.slice(2)] });
    } else saida.push({ t: 'p', texto: linha });
  }
  return saida;
}

// "**negrito** e texto" → [['negrito', true], [' e texto', false]]
export const trechos = (texto: string) => texto.split('**').map((parte, i) => [parte, i % 2 === 1] as const);
