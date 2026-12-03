import Database from 'better-sqlite3';
import path from 'path';

// Conectar ao SQLite da aplicação
const dbPath = path.resolve(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

console.log('📦 Conectado ao banco de dados SQLite em:', dbPath);

// 1. Garantir existência da tabela book_expositions
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

// Levítico possui 27 capítulos
// Mapeamento dos blocos canónicos com versículos de cada capítulo
const leviticoExpositions: ExpositionSeed[] = [
  // --- Bloco 1: Levítico 1 a 7 ---
  // "O Sistema Sacrificial: O Acesso ao Deus Santo"
  {
    book: 'Levítico',
    chapter: 1,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-17',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 2,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-16',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 3,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-17',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 4,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-35',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 5,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-19',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 6,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-30',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },
  {
    book: 'Levítico',
    chapter: 7,
    section_order: 1,
    section_title: 'O Sistema Sacrificial: O Acesso ao Deus Santo',
    verse_range: '1-38',
    biblical_text: 'Prescrições detalhadas sobre os cinco sacrifícios fundamentais: Holocausto (consagração total), Oferta de Manjares (gratidão e serviço), Oferta de Paz (comunhão e reconciliação), Oferta pelo Pecado (purificação e expiação) e Oferta pela Culpa (reparação de danos).',
    exposition: 'Levítico ensina como um povo pecador pode habitar na presença de um Deus santo. Os sacrifícios mostram que a aproximação com o Criador exige substituição, entrega voluntária e reparação moral, apontando profeticamente para o sacrifício cabal de Cristo na cruz.',
    life_application: 'A verdadeira adoração envolve entrega sincera e consagração da vida a Deus. Em Cristo, temos acesso pleno e confiante ao trono da graça.'
  },

  // --- Bloco 2: Levítico 8 a 10 ---
  // "A Consagração Sacerdotal e a Tragédia do Fogo Estranho"
  {
    book: 'Levítico',
    chapter: 8,
    section_order: 1,
    section_title: 'A Consagração Sacerdotal e a Tragédia do Fogo Estranho',
    verse_range: '1-36',
    biblical_text: 'Moisés investe Arão e seus filhos no sacerdócio. O fogo do Senhor consome o sacrifício aprovado. Em seguida, Nadabe e Abiú oferecem fogo estranho diante do Senhor e perecem perante a Sua presença.',
    exposition: 'O sacerdócio exige fidelidade rigorosa às instruções de Deus. A morte instantânea de Nadabe e Abiú adverte solenemente contra o culto centrado na presunção humana: Deus deve ser santificado por todos os que d\'Ele se aproximam.',
    life_application: 'Não substitua a santidade e a Palavra de Deus por invenções e conveniências humanas. Sirva ao Senhor com temor reverente, integridade e devoção genuína.'
  },
  {
    book: 'Levítico',
    chapter: 9,
    section_order: 1,
    section_title: 'A Consagração Sacerdotal e a Tragédia do Fogo Estranho',
    verse_range: '1-24',
    biblical_text: 'Moisés investe Arão e seus filhos no sacerdócio. O fogo do Senhor consome o sacrifício aprovado. Em seguida, Nadabe e Abiú oferecem fogo estranho diante do Senhor e perecem perante a Sua presença.',
    exposition: 'O sacerdócio exige fidelidade rigorosa às instruções de Deus. A morte instantânea de Nadabe e Abiú adverte solenemente contra o culto centrado na presunção humana: Deus deve ser santificado por todos os que d\'Ele se aproximam.',
    life_application: 'Não substitua a santidade e a Palavra de Deus por invenções e conveniências humanas. Sirva ao Senhor com temor reverente, integridade e devoção genuína.'
  },
  {
    book: 'Levítico',
    chapter: 10,
    section_order: 1,
    section_title: 'A Consagração Sacerdotal e a Tragédia do Fogo Estranho',
    verse_range: '1-20',
    biblical_text: 'Moisés investe Arão e seus filhos no sacerdócio. O fogo do Senhor consome o sacrifício aprovado. Em seguida, Nadabe e Abiú oferecem fogo estranho diante do Senhor e perecem perante a Sua presença.',
    exposition: 'O sacerdócio exige fidelidade rigorosa às instruções de Deus. A morte instantânea de Nadabe e Abiú adverte solenemente contra o culto centrado na presunção humana: Deus deve ser santificado por todos os que d\'Ele se aproximam.',
    life_application: 'Não substitua a santidade e a Palavra de Deus por invenções e conveniências humanas. Sirva ao Senhor com temor reverente, integridade e devoção genuína.'
  },

  // --- Bloco 3: Levítico 11 a 15 ---
  // "As Leis de Pureza: Santidade no Cotidiano"
  {
    book: 'Levítico',
    chapter: 11,
    section_order: 1,
    section_title: 'As Leis de Pureza: Santidade no Cotidiano',
    verse_range: '1-47',
    biblical_text: 'Orientações sobre animais limpos e imundos, higiene após o parto, diagnóstico e isolamento de doenças de pele e lepra, purificação de casas e regras de contaminação corporal.',
    exposition: 'A santidade bíblica permeia todas as esferas práticas da vida: alimentação, saúde pública, sexualidade e higiene. A distinção entre o puro e o impuro ensinava Israel a cultivar discernimento moral constante em suas escolhas diárias.',
    life_application: 'A fé bíblica não se restringe a rituais de culto; ela se manifesta na pureza do caráter, no cuidado com o corpo e na retidão das nossas práticas diárias.'
  },
  {
    book: 'Levítico',
    chapter: 12,
    section_order: 1,
    section_title: 'As Leis de Pureza: Santidade no Cotidiano',
    verse_range: '1-8',
    biblical_text: 'Orientações sobre animais limpos e imundos, higiene após o parto, diagnóstico e isolamento de doenças de pele e lepra, purificação de casas e regras de contaminação corporal.',
    exposition: 'A santidade bíblica permeia todas as esferas práticas da vida: alimentação, saúde pública, sexualidade e higiene. A distinção entre o puro e o impuro ensinava Israel a cultivar discernimento moral constante em suas escolhas diárias.',
    life_application: 'A fé bíblica não se restringe a rituais de culto; ela se manifesta na pureza do caráter, no cuidado com o corpo e na retidão das nossas práticas diárias.'
  },
  {
    book: 'Levítico',
    chapter: 13,
    section_order: 1,
    section_title: 'As Leis de Pureza: Santidade no Cotidiano',
    verse_range: '1-59',
    biblical_text: 'Orientações sobre animais limpos e imundos, higiene após o parto, diagnóstico e isolamento de doenças de pele e lepra, purificação de casas e regras de contaminação corporal.',
    exposition: 'A santidade bíblica permeia todas as esferas práticas da vida: alimentação, saúde pública, sexualidade e higiene. A distinção entre o puro e o impuro ensinava Israel a cultivar discernimento moral constante em suas escolhas diárias.',
    life_application: 'A fé bíblica não se restringe a rituais de culto; ela se manifesta na pureza do caráter, no cuidado com o corpo e na retidão das nossas práticas diárias.'
  },
  {
    book: 'Levítico',
    chapter: 14,
    section_order: 1,
    section_title: 'As Leis de Pureza: Santidade no Cotidiano',
    verse_range: '1-57',
    biblical_text: 'Orientações sobre animais limpos e imundos, higiene após o parto, diagnóstico e isolamento de doenças de pele e lepra, purificação de casas e regras de contaminação corporal.',
    exposition: 'A santidade bíblica permeia todas as esferas práticas da vida: alimentação, saúde pública, sexualidade e higiene. A distinção entre o puro e o impuro ensinava Israel a cultivar discernimento moral constante em suas escolhas diárias.',
    life_application: 'A fé bíblica não se restringe a rituais de culto; ela se manifesta na pureza do caráter, no cuidado com o corpo e na retidão das nossas práticas diárias.'
  },
  {
    book: 'Levítico',
    chapter: 15,
    section_order: 1,
    section_title: 'As Leis de Pureza: Santidade no Cotidiano',
    verse_range: '1-33',
    biblical_text: 'Orientações sobre animais limpos e imundos, higiene após o parto, diagnóstico e isolamento de doenças de pele e lepra, purificação de casas e regras de contaminação corporal.',
    exposition: 'A santidade bíblica permeia todas as esferas práticas da vida: alimentação, saúde pública, sexualidade e higiene. A distinção entre o puro e o impuro ensinava Israel a cultivar discernimento moral constante em suas escolhas diárias.',
    life_application: 'A fé bíblica não se restringe a rituais de culto; ela se manifesta na pureza do caráter, no cuidado com o corpo e na retidão das nossas práticas diárias.'
  },

  // --- Bloco 4: Levítico 16 ---
  // "Yom Kippur: O Dia da Expiação e o Bode Emissário"
  {
    book: 'Levítico',
    chapter: 16,
    section_order: 1,
    section_title: 'Yom Kippur: O Dia da Expiação e o Bode Emissário',
    verse_range: '1-34',
    biblical_text: 'O sumo sacerdote entra uma vez ao ano no Santo dos Santos com sangue expiatório. Arão confessa as transgressões sobre o bode vivo (emissário), que é enviado ao deserto carregando as culpas do povo.',
    exposition: 'O Yom Kippur é o coração teológico do Pentateuco. O ritual duplo revela os dois aspectos da redenção: a expiação da culpa perante a justiça divina (o primeiro bode) e o cancelamento/remoção definitiva da vergonha do pecado para longe da comunidade (o bode emissário).',
    life_application: 'Cristo é tanto o nosso sacrifício expiatório quanto Aquele que removeu definitivamente os nossos pecados. Em Sua graça encontramos perdão absoluto e liberdade da culpa.'
  },

  // --- Bloco 5: Levítico 17 a 22 ---
  // "O Código de Santidade: Sede Santos Porque Eu Sou Santo"
  {
    book: 'Levítico',
    chapter: 17,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-16',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },
  {
    book: 'Levítico',
    chapter: 18,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-30',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },
  {
    book: 'Levítico',
    chapter: 19,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-37',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },
  {
    book: 'Levítico',
    chapter: 20,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-27',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },
  {
    book: 'Levítico',
    chapter: 21,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-24',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },
  {
    book: 'Levítico',
    chapter: 22,
    section_order: 1,
    section_title: 'O Código de Santidade: Sede Santos Porque Eu Sou Santo',
    verse_range: '1-33',
    biblical_text: 'A santidade do sangue como princípio de vida, proibições de condutas imorais e sacrifícios pagãos, o mandamento nuclear \'amarás o teu próximo como a ti mesmo\' (Lv 19:18) e a conduta irrepreensível dos sacerdotes.',
    exposition: 'O chamado à santidade ética fundamenta-se no próprio caráter de Deus (\'Sede santos, porque eu, o Senhor vosso Deus, sou santo\'). A honra devida a Deus expressa-se no respeito aos idosos, na justiça nos negócios e na generosidade para com os pobres e estrangeiros colhendo as sobras dos campos.',
    life_application: 'A medida da nossa santidade pessoal é a nossa capacidade de amar e fazer justiça ao próximo. Seja o reflexo prático do amor e da integridade de Deus no mundo.'
  },

  // --- Bloco 6: Levítico 23 a 25 ---
  // "As Festas Sagradas, o Ano Sabático e o Jubileu da Redenção"
  {
    book: 'Levítico',
    chapter: 23,
    section_order: 1,
    section_title: 'As Festas Sagradas, o Ano Sabático e o Jubileu da Redenção',
    verse_range: '1-44',
    biblical_text: 'O calendário litúrgico (Páscoa, Primícias, Pentecostes, Trombetas, Expiação e Tabernáculos). A ordem do Ano Sabático para descanso da terra e a proclamação do Jubileu a cada cinquenta anos com libertação de escravos e restituição de terras.',
    exposition: 'O tempo pertence a Deus. As festas celebravam a memória da redenção e as colheitas. O Jubileu representava uma revolução socioeconômica de graça: nenhuma dívida ou escravidão poderia ser eterna, impedindo a concentração opressiva de riquezas e proclamando a libertação dos oprimidos.',
    life_application: 'Aprenda a celebrar e a descansar na provisão de Deus. O Reino dos Céus traz liberdade aos cativos e renovação de esperança para todos os que precisam de recomeço.'
  },
  {
    book: 'Levítico',
    chapter: 24,
    section_order: 1,
    section_title: 'As Festas Sagradas, o Ano Sabático e o Jubileu da Redenção',
    verse_range: '1-23',
    biblical_text: 'O calendário litúrgico (Páscoa, Primícias, Pentecostes, Trombetas, Expiação e Tabernáculos). A ordem do Ano Sabático para descanso da terra e a proclamação do Jubileu a cada cinquenta anos com libertação de escravos e restituição de terras.',
    exposition: 'O tempo pertence a Deus. As festas celebravam a memória da redenção e as colheitas. O Jubileu representava uma revolução socioeconômica de graça: nenhuma dívida ou escravidão poderia ser eterna, impedindo a concentração opressiva de riquezas e proclamando a libertação dos oprimidos.',
    life_application: 'Aprenda a celebrar e a descansar na provisão de Deus. O Reino dos Céus traz liberdade aos cativos e renovação de esperança para todos os que precisam de recomeço.'
  },
  {
    book: 'Levítico',
    chapter: 25,
    section_order: 1,
    section_title: 'As Festas Sagradas, o Ano Sabático e o Jubileu da Redenção',
    verse_range: '1-55',
    biblical_text: 'O calendário litúrgico (Páscoa, Primícias, Pentecostes, Trombetas, Expiação e Tabernáculos). A ordem do Ano Sabático para descanso da terra e a proclamação do Jubileu a cada cinquenta anos com libertação de escravos e restituição de terras.',
    exposition: 'O tempo pertence a Deus. As festas celebravam a memória da redenção e as colheitas. O Jubileu representava uma revolução socioeconômica de graça: nenhuma dívida ou escravidão poderia ser eterna, impedindo a concentração opressiva de riquezas e proclamando a libertação dos oprimidos.',
    life_application: 'Aprenda a celebrar e a descansar na provisão de Deus. O Reino dos Céus traz liberdade aos cativos e renovação de esperança para todos os que precisam de recomeço.'
  },

  // --- Bloco 7: Levítico 26 e 27 ---
  // "Bênçãos, Advertências da Aliança e a Consagração de Votos"
  {
    book: 'Levítico',
    chapter: 26,
    section_order: 1,
    section_title: 'Bênçãos, Advertências da Aliança e a Consagração de Votos',
    verse_range: '1-46',
    biblical_text: 'Promessas de paz, fertilidade e presença protetora para a fidelidade à aliança; advertências severas contra a rebelião persistente; e prescrições sobre votos dedicados ao Senhor e os dízimos da terra.',
    exposition: 'O livro encerra com a escolha entre a vida abençoada na aliança e o declínio decorrente da apostasia, concluindo com a promessa de que Deus jamais rejeitará irrevogavelmente o Seu povo quebrantado. O capítulo 27 reforça a lealdade na entrega de votos e ofertas ao Altíssimo.',
    life_application: 'A fidelidade a Deus gera estabilidade, paz interior e comunhão duradoura. Consagre seus projetos e compromissos com sinceridade e perseverança.'
  },
  {
    book: 'Levítico',
    chapter: 27,
    section_order: 1,
    section_title: 'Bênçãos, Advertências da Aliança e a Consagração de Votos',
    verse_range: '1-34',
    biblical_text: 'Promessas de paz, fertilidade e presença protetora para a fidelidade à aliança; advertências severas contra a rebelião persistente; e prescrições sobre votos dedicados ao Senhor e os dízimos da terra.',
    exposition: 'O livro encerra com a escolha entre a vida abençoada na aliança e o declínio decorrente da apostasia, concluindo com a promessa de que Deus jamais rejeitará irrevogavelmente o Seu povo quebrantado. O capítulo 27 reforça a lealdade na entrega de votos e ofertas ao Altíssimo.',
    life_application: 'A fidelidade a Deus gera estabilidade, paz interior e comunhão duradoura. Consagre seus projetos e compromissos com sinceridade e perseverança.'
  }
];

// Inserção ou atualização no banco
const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
  WHERE id = ?
`);

const insertMany = db.transaction((items: ExpositionSeed[]) => {
  for (const item of items) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run(
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application,
        existing.id
      );
      console.log(`🔄 Seção atualizada: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(
        item.book,
        item.chapter,
        item.section_order,
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application
      );
      console.log(`✨ Nova seção inserida: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

insertMany(leviticoExpositions);

const totalLevitico = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Levítico') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Levítico') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de Levítico concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Levítico: ${totalLevitico.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Levítico: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Livros na base: ${allBooks.map(b => b.book).join(', ')}\n`);
