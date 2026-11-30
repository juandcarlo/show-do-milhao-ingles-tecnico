/**
 * BANCO DE QUESTÕES - SHOW DO MILHÃO (AV2 INGLÊS TÉCNICO - PROF.ª DANIELLE SANTOS)
 * 36 perguntas diretas e progressivas baseadas nos slides das aulas,
 * com embaralhamento e controle de histórico para não repetir questões entre partidas.
 */

export const ESCADA_PREMIOS = [
  { nivel: 1, premio: 1000, rotulo: 'R$ 1.000', premioParar: 0, premioErrar: 0, portoSeguro: false },
  { nivel: 2, premio: 2000, rotulo: 'R$ 2.000', premioParar: 1000, premioErrar: 0, portoSeguro: false },
  { nivel: 3, premio: 5000, rotulo: 'R$ 5.000', premioParar: 2000, premioErrar: 0, portoSeguro: true },
  { nivel: 4, premio: 10000, rotulo: 'R$ 10.000', premioParar: 5000, premioErrar: 5000, portoSeguro: false },
  { nivel: 5, premio: 25000, rotulo: 'R$ 25.000', premioParar: 10000, premioErrar: 5000, portoSeguro: false },
  { nivel: 6, premio: 50000, rotulo: 'R$ 50.000', premioParar: 25000, premioErrar: 5000, portoSeguro: true },
  { nivel: 7, premio: 100000, rotulo: 'R$ 100.000', premioParar: 50000, premioErrar: 50000, portoSeguro: false },
  { nivel: 8, premio: 250000, rotulo: 'R$ 250.000', premioParar: 100000, premioErrar: 50000, portoSeguro: false },
  { nivel: 9, premio: 500000, rotulo: 'R$ 500.000', premioParar: 250000, premioErrar: 50000, portoSeguro: false },
  { nivel: 10, premio: 1000000, rotulo: 'R$ 1.000.000', premioParar: 500000, premioErrar: 0, portoSeguro: true, perguntaFinal: true },
];

export const PRIZE_LADDER = ESCADA_PREMIOS.map((item) => ({
  level: item.nivel,
  prize: item.premio,
  label: item.rotulo,
  stopPrize: item.premioParar,
  wrongPrize: item.premioErrar,
  isMilestone: item.portoSeguro,
  isFinal: Boolean(item.perguntaFinal),
}));

export const BANCO_QUESTOES_COMPLETO = [
  // --- NUMBERS (1 a 6) ---
  {
    id: 'q-numbers-1',
    category: 'Numbers',
    question:
      'In Python, if alunos = ["Ana", "Carlos", "Pedro", "Maria"], which ordinal position does alunos[2] represent?',
    options: ['Third (3rd)', 'Second (2nd)', 'Fourth (4th)', 'First (1st)'],
    correctAnswer: 0,
    explanation:
      'Em Python, o índice começa em 0 (first), então o índice 2 representa o terceiro (third / 3rd) elemento.',
  },
  {
    id: 'q-numbers-2',
    category: 'Cardinal & Ordinal Numbers',
    question: 'How do you write the ordinal number 45th in English?',
    options: ['Forty-fifth', 'Fourty-five', 'Forty-fiveth', 'Fourty-fifth'],
    correctAnswer: 0,
    explanation:
      "Em números ordinais compostos, apenas o último algarismo vai para a forma ordinal (five -> fifth), e 'forty' se escreve sem 'u'.",
  },
  {
    id: 'q-numbers-3',
    category: 'Decimal Numbers',
    question: 'How do you read the decimal number 3.14 in English?',
    options: [
      'Three point one four',
      'Three dot fourteen',
      'Three comma one four',
      'Third point fourteen',
    ],
    correctAnswer: 0,
    explanation:
      "Em números decimais em inglês, usamos 'point' e lemos cada dígito após o ponto separadamente: 'three point one four'.",
  },
  {
    id: 'q-numbers-4',
    category: 'Point vs. Dot vs. Full Stop',
    question:
      'In computing, how do we pronounce the "." in the domain name "google.com" or file "main.py"?',
    options: ['Dot', 'Point', 'Full stop', 'Comma'],
    correctAnswer: 0,
    explanation:
      "Na informática (domínios e extensões de arquivos), o ponto é lido como 'dot'. Em decimais é 'point', e no fim da frase é 'full stop' / 'period'.",
  },
  {
    id: 'q-numbers-5',
    category: 'Ordinal Numbers',
    question: 'How do you write the ordinal number 21st in English?',
    options: ['Twenty-first', 'Twenty-one', 'Twentieth-first', 'Twenty-oneth'],
    correctAnswer: 0,
    explanation:
      "Para ordinais terminados em 1 (exceto 11), usamos 'first': twenty-first (21st).",
  },
  {
    id: 'q-numbers-6',
    category: 'Ordinal Numbers',
    question: 'Which option correctly spells the ordinal number 12th in English?',
    options: ['Twelfth', 'Twelveth', 'Twelvth', 'Twelve-th'],
    correctAnswer: 0,
    explanation:
      "No número 12 (twelve), a terminação '-ve' muda para '-fth' na forma ordinal: 'twelfth'.",
  },

  // --- PRONOUNS & DEMONSTRATIVES (7 a 12) ---
  {
    id: 'q-pronouns-1',
    category: 'Pronouns (Subject & Object)',
    question:
      'Complete: "___ are studying Computer Science, and the teacher gave the assignment to ___."',
    options: ['We / us', 'Us / we', 'We / we', 'Our / us'],
    correctAnswer: 0,
    explanation:
      "'We' é pronome sujeito (antes do verbo) e 'us' é pronome objeto (depois da preposição 'to').",
  },
  {
    id: 'q-pronouns-2',
    category: 'Demonstrative Pronouns',
    question:
      'Pointing to computers that are FAR from you (plural), which sentence is correct?',
    options: [
      'Those are computers.',
      'These are computers.',
      'That is computers.',
      'This are computers.',
    ],
    correctAnswer: 0,
    explanation:
      "'Those' é usado para plural e longe (L - Longe) do falante.",
  },
  {
    id: 'q-pronouns-3',
    category: 'Demonstrative Pronouns',
    question:
      'Holding a single smartphone in your hand (NEAR and singular), which sentence should you use?',
    options: [
      'This is my smartphone.',
      'These is my smartphone.',
      'That are my smartphone.',
      'Those is my smartphone.',
    ],
    correctAnswer: 0,
    explanation:
      "'This' é usado para singular e perto do falante.",
  },
  {
    id: 'q-pronouns-4',
    category: 'Reflexive Pronouns',
    question:
      'Complete with the correct reflexive pronoun: "After the update, the server rebooted ___."',
    options: ['itself', 'himself', 'themselves', 'yourself'],
    correctAnswer: 0,
    explanation:
      "Como 'the server' é um objeto/sistema no singular (it), o pronome reflexivo correspondente é 'itself'.",
  },
  {
    id: 'q-pronouns-5',
    category: 'Subject & Object Pronouns',
    question:
      'Complete: "The bug was found by ___, so ___ fixed the code immediately."',
    options: ['him / he', 'he / him', 'his / him', 'he / his'],
    correctAnswer: 0,
    explanation:
      "Depois da preposição 'by' usamos o pronome objeto ('him'), e antes do verbo 'fixed' usamos o pronome sujeito ('he').",
  },
  {
    id: 'q-pronouns-6',
    category: 'Possessive Adjectives',
    question:
      'Complete: "The company updated ___ security policy yesterday."',
    options: ['its', 'it', 'they', 'his'],
    correctAnswer: 0,
    explanation:
      "'Its' (sem apóstrofo) é o adjetivo possessivo para coisas, empresas ou sistemas no singular ('sua política').",
  },

  // --- PRESENT PERFECT (13 a 16) ---
  {
    id: 'q-present-perfect-1',
    category: 'Present Perfect (Since vs. For)',
    question:
      'Complete: "I have studied programming ___ 2023, and I have worked on this project ___ six months."',
    options: ['since / for', 'for / since', 'since / since', 'for / for'],
    correctAnswer: 0,
    explanation:
      "Usamos 'since' para indicar o ponto exato de início (2023) e 'for' para duração de tempo (six months).",
  },
  {
    id: 'q-present-perfect-2',
    category: 'Present Perfect (Already vs. Yet)',
    question:
      'Complete the negative sentence: "The developer has not finished the backup ___."',
    options: ['yet', 'already', 'since', 'for'],
    correctAnswer: 0,
    explanation:
      "Em frases negativas e interrogativas no Present Perfect, usamos 'yet' (ainda / já) no final da frase.",
  },
  {
    id: 'q-present-perfect-3',
    category: 'Present Perfect Structure',
    question:
      'Complete: "The team ___ already deployed the new version to production."',
    options: ['has', 'have', 'is', 'was'],
    correctAnswer: 0,
    explanation:
      "No Present Perfect, 'the team' (singular) usa o auxiliar 'has' + particípio passado ('deployed').",
  },
  {
    id: 'q-present-perfect-4',
    category: 'Present Perfect (Ever / Never)',
    question:
      'How do you ask someone if they have had an experience with Linux at any time in their life?',
    options: [
      'Have you ever used Linux?',
      'Did you ever used Linux?',
      'Are you ever using Linux?',
      'Has you ever use Linux?',
    ],
    correctAnswer: 0,
    explanation:
      "Usamos 'Have you ever + particípio passado' no Present Perfect para perguntar sobre experiências de vida ('alguma vez').",
  },

  // --- PAST CONTINUOUS & VERB TENSES (17 a 22) ---
  {
    id: 'q-past-cont-1',
    category: 'Past Continuous',
    question:
      'Which option shows the correct grammatical structure of the Past Continuous tense?',
    options: [
      'Verb to be (past) + main verb + -ing',
      'Verb to be (present) + main verb + -ing',
      'Verb to be (past) + to + main verb',
      'Verb to be (past) + past participle',
    ],
    correctAnswer: 0,
    explanation:
      'O Past Continuous é formado por was/were (to be no passado) + verbo principal com -ing.',
  },
  {
    id: 'q-past-cont-2',
    category: 'Past Continuous in Context',
    question:
      'Complete with Past Continuous: "Yesterday at 8 PM, the developers ___ the new system."',
    options: ['were testing', 'was testing', 'are testing', 'tested'],
    correctAnswer: 0,
    explanation:
      "Como o sujeito 'the developers' está no plural, usamos 'were' + verbo com -ing.",
  },
  {
    id: 'q-past-cont-3',
    category: 'Past Continuous vs. Simple Past',
    question:
      'Complete: "The server ___ requests when the power outage occurred."',
    options: ['was processing', 'is processing', 'processed', 'will process'],
    correctAnswer: 0,
    explanation:
      "Usamos o Past Continuous ('was processing') para uma ação contínua no passado interrompida por outro evento ('occurred').",
  },
  {
    id: 'q-future-1',
    category: 'Simple Future (Going to vs. Will)',
    question:
      'For a scheduled task already planned in cron, which future form is best? "The backup ___ at midnight."',
    options: ['is going to run', 'will running', 'going to ran', 'was going run'],
    correctAnswer: 0,
    explanation:
      "'Be going to' ('is going to run') é usado para tarefas previamente agendadas e planos futuros.",
  },
  {
    id: 'q-future-2',
    category: 'Simple Future (Will)',
    question:
      'Complete the runtime prediction: "If the CPU overheats, the system ___ automatically."',
    options: ['will shut down', 'will shutting down', 'is shut down', 'shuts down yesterday'],
    correctAnswer: 0,
    explanation:
      "Para previsões ou reações imediatas em tempo de execução, usamos 'will' + verbo na forma base ('will shut down').",
  },
  {
    id: 'q-present-simple',
    category: 'Simple Present & Frequency',
    question:
      'Complete: "Our CI/CD pipeline always ___ automated tests before deployment."',
    options: ['runs', 'run', 'running', 'is run'],
    correctAnswer: 0,
    explanation:
      "No Simple Present com sujeito singular ('our pipeline'), o verbo recebe '-s' ('runs'), e o advérbio 'always' vem antes do verbo.",
  },

  // --- MODAL VERBS (23 a 27) ---
  {
    id: 'q-modals-1',
    category: 'Modal Verbs (Polite Request)',
    question:
      'You are in class and need to ask the teacher politely to leave the room. Which is the most formal?',
    options: [
      'May I go to the toilet, please?',
      'Can I go to the toilet, please?',
      'Must I go to the toilet, please?',
      'Should I go to the toilet, please?',
    ],
    correctAnswer: 0,
    explanation:
      "'May' é o verbo modal mais formal e educado para pedir permissão.",
  },
  {
    id: 'q-modals-2',
    category: 'Modal Verbs (Must vs. Should)',
    question:
      'Which modal verb expresses a strong obligation or rule, while the other expresses advice?',
    options: [
      'Must (obligation) / Should (advice)',
      'Should (obligation) / Must (advice)',
      'May (obligation) / Can (advice)',
      'Might (obligation) / Could (advice)',
    ],
    correctAnswer: 0,
    explanation:
      "'Must' indica obrigação forte ou regra; 'Should' indica conselho ou recomendação.",
  },
  {
    id: 'q-modals-3',
    category: 'Modal Verbs (Prohibition)',
    question:
      'In cybersecurity, how do you express strict prohibition? "Users ___ share their root passwords."',
    options: ['must not', 'do not have to', 'might', 'should'],
    correctAnswer: 0,
    explanation:
      "'Must not' (mustn't) expressa proibição absoluta ('não devem / é proibido').",
  },
  {
    id: 'q-modals-4',
    category: 'Modal Verbs (Possibility)',
    question:
      'Which modal verb expresses a low possibility? "The server ___ crash if traffic increases."',
    options: ['might', 'must', 'shall', 'have to'],
    correctAnswer: 0,
    explanation:
      "'Might' indica uma possibilidade incerta ou baixa ('pode ser que / talvez').",
  },
  {
    id: 'q-modals-5',
    category: 'Modal Verbs (Ability)',
    question:
      'Complete: "Python ___ process large datasets quickly using optimized libraries."',
    options: ['can', 'must not', 'may not', 'to can'],
    correctAnswer: 0,
    explanation:
      "'Can' expressa capacidade ou habilidade de realizar uma tarefa, e verbos modais nunca levam 'to'.",
  },

  // --- ADVERBS & INDEFINITE PRONOUNS (28 a 33) ---
  {
    id: 'q-adverbs-1',
    category: 'Adverbs vs. Adjectives',
    question:
      'In "This is a fast processor" and "The code runs fast", what are the functions of "fast"?',
    options: [
      'Adjective and Adverb',
      'Adverb and Adjective',
      'Both are Adjectives',
      'Both are Adverbs',
    ],
    correctAnswer: 0,
    explanation:
      "Palavras como 'fast' e 'hard' são invariáveis: qualificam substantivos (adjetivo) e modificam verbos (advérbio) sem '-ly'.",
  },
  {
    id: 'q-adverbs-2',
    category: 'Adverbs & Order of Time',
    question:
      'Complete: "___ you deploy the app, remember the server crashed ___."',
    options: [
      'Wherever / yesterday night',
      'Whoever / night yesterday',
      'Whenever / night yesterday',
      'Whatever / yesterday night',
    ],
    correctAnswer: 0,
    explanation:
      "'Wherever' significa 'onde quer que' (lugar), e a ordem dos advérbios de tempo vai do mais preciso para o menos preciso (yesterday night).",
  },
  {
    id: 'q-adverbs-3',
    category: 'Indefinite Adverbial Pronouns',
    question:
      'Which indefinite adverbial pronoun means "quem quer que" (referring to a person)?',
    options: ['Whoever', 'Whatever', 'Whichever', 'Whenever'],
    correctAnswer: 0,
    explanation: "'Whoever' refere-se a pessoas (quem quer que).",
  },
  {
    id: 'q-adverbs-4',
    category: 'Indefinite Adverbial Pronouns',
    question:
      'Which pronoun means "a qualquer momento que / sempre que" (referring to time)?',
    options: ['Whenever', 'Wherever', 'Whoever', 'Whatever'],
    correctAnswer: 0,
    explanation:
      "'Whenever' refere-se a tempo ('sempre que / a qualquer momento que').",
  },
  {
    id: 'q-adverbs-5',
    category: 'Adverbs of Manner',
    question:
      'Complete with an Adverb of Manner: "The Kubernetes cluster scaled the pods ___."',
    options: ['automatically', 'automatic', 'automation', 'automate'],
    correctAnswer: 0,
    explanation:
      "Advérbios de modo explicam COMO a ação ocorreu e geralmente terminam em '-ly': 'automatically'.",
  },
  {
    id: 'q-adverbs-6',
    category: 'Invariable Adverbs (Hard vs. Hardly)',
    question:
      'Which sentence correctly says that the cooling fan works with great effort?',
    options: [
      'The cooling fan works hard.',
      'The cooling fan works hardly.',
      'The cooling fan works fastly.',
      'The cooling fan hardly works.',
    ],
    correctAnswer: 0,
    explanation:
      "'Hard' é invariável (trabalha duro / com esforço). 'Hardly' significa 'quase não / mal', mudando o sentido!",
  },

  // --- LINKING WORDS & FORMAL GREETINGS (34 a 36) ---
  {
    id: 'q-greetings-1',
    category: 'Formal Greetings',
    question:
      'When you meet someone for the first time in a formal situation, what is the best reply to "How do you do?"',
    options: [
      'How do you do?',
      'I am fine, thanks.',
      'See you later.',
      'Nice to meet you too.',
    ],
    correctAnswer: 0,
    explanation:
      "'How do you do?' é um cumprimento muito formal que geralmente se responde repetindo 'How do you do?'.",
  },
  {
    id: 'q-linking-1',
    category: 'Linking Words (Contrast)',
    question:
      'Complete with a contrast connector: "The algorithm is simple; ___, it solves the problem very fast."',
    options: ['however', 'therefore', 'because', 'so'],
    correctAnswer: 0,
    explanation:
      "'However' (no entanto / contudo) é um conectivo usado para expressar contraste entre duas ideias.",
  },
  {
    id: 'q-linking-2',
    category: 'Linking Words (Conclusion)',
    question:
      'Complete with a conclusion connector: "The RAM was full; ___, the program crashed."',
    options: ['therefore', 'although', 'however', 'but'],
    correctAnswer: 0,
    explanation:
      "'Therefore' (portanto / logo) indica conclusão ou consequência lógica de um fato anterior.",
  },
];

const LETRAS = ['A', 'B', 'C', 'D'];
const CHAVE_HISTORICO_QUESTOES = 'show_milhao_questoes_usadas_v1';

function embaralharLista(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function embaralharOpcoesDaQuestao(questao) {
  const itens = questao.options.map((texto, idx) => ({
    texto: texto.replace(/^[A-D]\)\s*/, ''),
    correta: idx === questao.correctAnswer,
  }));

  const embaralhadas = embaralharLista(itens);
  const novoIndiceCorreto = embaralhadas.findIndex((item) => item.correta);

  return {
    ...questao,
    options: embaralhadas.map((item, idx) => `${LETRAS[idx]}) ${item.texto}`),
    correctAnswer: novoIndiceCorreto,
  };
}

function obterIdsUsados() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CHAVE_HISTORICO_QUESTOES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function salvarIdsUsados(ids) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CHAVE_HISTORICO_QUESTOES, JSON.stringify(ids));
  } catch {
    // Ignorar erros de storage
  }
}

/**
 * Sorteia 10 perguntas principais + 3 reservas sem repetir perguntas das partidas anteriores
 * até que todas as 36 questões do banco tenham sido utilizadas.
 */
export function sortearPerguntasPartida() {
  const usados = new Set(obterIdsUsados());
  let disponiveis = BANCO_QUESTOES_COMPLETO.filter((q) => !usados.has(q.id));

  // Se restarem menos de 13 questões inéditas, reinicia o ciclo (evitando repetir as da última rodada)
  let selecionadas;
  if (disponiveis.length >= 13) {
    selecionadas = embaralharLista(disponiveis).slice(0, 13);
    const novosUsados = [...usados, ...selecionadas.map((q) => q.id)];
    salvarIdsUsados(novosUsados);
  } else {
    const restantesEmbaralhadas = embaralharLista(disponiveis);
    const jaUsadasEmbaralhadas = embaralharLista(
      BANCO_QUESTOES_COMPLETO.filter((q) => usados.has(q.id))
    );
    const complemento = jaUsadasEmbaralhadas.slice(0, 13 - restantesEmbaralhadas.length);
    selecionadas = [...restantesEmbaralhadas, ...complemento];
    // Inicia novo ciclo registrando apenas as questões sorteadas agora
    salvarIdsUsados(selecionadas.map((q) => q.id));
  }

  const comOpcoesEmbaralhadas = selecionadas.map(embaralharOpcoesDaQuestao);

  const principais = comOpcoesEmbaralhadas.slice(0, 10).map((q, idx) => ({
    ...q,
    level: idx + 1,
    prize: ESCADA_PREMIOS[idx].premio,
  }));

  const reservas = comOpcoesEmbaralhadas.slice(10);

  return { principais, reservas };
}

export const PERGUNTAS_PRINCIPAIS = BANCO_QUESTOES_COMPLETO.slice(0, 10).map((q, idx) => ({
  ...q,
  level: idx + 1,
  prize: ESCADA_PREMIOS[idx].premio,
}));

export const PERGUNTAS_RESERVA = BANCO_QUESTOES_COMPLETO.slice(10, 13);

export const MAIN_QUESTIONS = PERGUNTAS_PRINCIPAIS;
export const RESERVE_QUESTIONS = PERGUNTAS_RESERVA;

export default PERGUNTAS_PRINCIPAIS;
