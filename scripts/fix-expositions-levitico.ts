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

// 2. Definir o conteúdo individualizado para Levítico 1 a 10
// e preservar com fidelidade os capítulos 11 a 27
const leviticoExpositions: ExpositionSeed[] = [
  // --- Levítico 1 ---
  {
    book: 'Levítico',
    chapter: 1,
    section_order: 1,
    section_title: 'O Holocausto: A Consagração Total e Voluntária',
    verse_range: '1-17',
    biblical_text: 'O Senhor chama Moisés da Tenda da Congregação e instrui sobre o holocausto: oferta voluntária de gado, ovelhas ou aves sem defeito, queimada totalmente no altar como cheiro suave ao Senhor.',
    exposition: 'O holocausto simboliza a entrega total e incondicional do adorador a Deus. Diferente de outros ritos, toda a vítima era consumida pelo fogo, apontando para a consagração absoluta de Cristo e o chamado para oferecermos nossos próprios corpos em sacrifício vivo e santo.',
    life_application: 'A verdadeira adoração não faz concessões nem retém partes para conveniência própria. Apresente toda a sua vida e planos diante de Deus em consagração integral.'
  },

  // --- Levítico 2 ---
  {
    book: 'Levítico',
    chapter: 2,
    section_order: 1,
    section_title: 'A Oferta de Cereais: Trabalho, Gratidão e a Aliança do Sal',
    verse_range: '1-16',
    biblical_text: 'A oferta de manjares de flor de farinha com azeite, incenso e sal, sem fermento nem mel. O sacerdote queima a porção memorial sobre o altar, e o restante pertence aos sacerdotes.',
    exposition: 'Esta é a única das cinco ofertas principais que não envolve sangue de animais. Ela celebra os frutos do trabalho humano consagrados a Deus. A proibição do fermento (símbolo de corrupção) e a exigência do sal (símbolo de aliança perpétua e preservação) exigem pureza e lealdade contínua no serviço.',
    life_application: 'Honre ao Senhor com os frutos do seu trabalho e talentos diários. Mantenha suas motivações puras de hipocrisia e preserve a fidelidade aos compromissos da sua aliança com Deus.'
  },

  // --- Levítico 3 ---
  {
    book: 'Levítico',
    chapter: 3,
    section_order: 1,
    section_title: 'O Sacrifício de Paz: Comunhão, Reconciliação e Gratidão',
    verse_range: '1-17',
    biblical_text: 'Prescrições sobre o sacrifício de paz (ovelhas, bodes ou gado), em que a gordura e os rins são queimados para o Senhor, enquanto a carne é partilhada em comunhão solene.',
    exposition: 'O sacrifício pacífico (Shelamim) é uma celebração de comunhão restaurada (Shalom). É a única oferta em que Deus, o sacerdote e o adorador participam da mesma mesa, antecipando a mesa da Ceia do Senhor e a paz operada pelo sangue de Cristo.',
    life_application: 'A paz com Deus destrava a reconciliação e a comunhão genuína com o próximo. Cultive mesas de partilha, gratidão e relacionamentos pacificados.'
  },

  // --- Levítico 4 ---
  {
    book: 'Levítico',
    chapter: 4,
    section_order: 1,
    section_title: 'A Oferta pelo Pecado: A Purificação das Faltas Não Intencionais',
    verse_range: '1-35',
    biblical_text: 'Procedimentos de expiação por pecados cometidos por inadvertência ou ignorância, com gradações de responsabilidade para o sumo sacerdote, toda a congregação, os líderes e o cidadão comum.',
    exposition: 'A gravidade do pecado é proporcional à esfera de liderança e influência de quem o comete. O ritual com sangue purifica a contaminação do santuário, demonstrando que a ignorância não anula a necessidade de expiação e perdão.',
    life_application: 'Líderes carregam maior responsabilidade ética e espiritual diante de Deus e da comunidade. Não menospreze faltas cometidas por descuido; busque purificação e arrependimento contínuos.'
  },

  // --- Levítico 5 ---
  {
    book: 'Levítico',
    chapter: 5,
    section_order: 1,
    section_title: 'A Oferta pela Culpa: Quebra de Confiança, Omissão e Reparação',
    verse_range: '1-19',
    biblical_text: 'Casos de negligência ao testemunhar, contaminação acidental e juramentos precipitados, exigindo confissão pública, oferta acessível aos pobres e restituição de faltas contra as coisas sagradas.',
    exposition: 'O capítulo 5 aborda as áreas cinzentas do cotidiano: o silêncio covarde perante a injustiça e palavras impensadas. Deus oferece alternativas sacrificiais acessíveis até aos mais pobres, provando que a pobreza material jamais impede o acesso à graça e ao perdão.',
    life_application: 'Não se cale quando a verdade precisar ser defendida. Tenha cuidado com promessas impulsivas e pratique a reparação imediata de erros cometidos contra o próximo.'
  },

  // --- Levítico 6 ---
  {
    book: 'Levítico',
    chapter: 6,
    section_order: 1,
    section_title: 'A Restituição Civil e o Fogo Contínuo do Altar',
    verse_range: '1-30',
    biblical_text: 'Quem defraudar o próximo mediante roubo, extorsão ou falsidade deve restituir o valor integral acrescido de um quinto (20%). A ordem sacerdotal declara: \'O fogo arderá continuamente sobre o altar; não se apagará\'.',
    exposition: 'Levítico une a teologia do altar à justiça econômica das ruas: não existe perdão divino autêntico sem restauração prática dos prejuízos causados ao semelhante. O fogo contínuo da presença e adoração a Deus nunca deve extinguir-se na comunidade.',
    life_application: 'O arrependimento genuíno se traduz em atitudes práticas de restituição e honestidade material. Mantenha a chama da oração e da devoção acesa no altar do seu coração todos os dias.'
  },

  // --- Levítico 7 ---
  {
    book: 'Levítico',
    chapter: 7,
    section_order: 1,
    section_title: 'As Porções dos Sacerdotes e as Leis da Oferta de Ação de Graças',
    verse_range: '1-38',
    biblical_text: 'Instruções complementares sobre a partilha das carnes sacrificiais, a oferta de gratidão (Todah) com bolos asmos e a severa advertência contra comer sangue ou gordura.',
    exposition: 'O culto providencia sustento digno e ordenado aos ministros que servem ao santuário. A oferta de ação de graças devia ser consumida sem demora com alegria, ensinando que a celebração da bondade de Deus não deve ser postergada nem acumulada com avareza.',
    life_application: 'Agradeça com prontidão e generosidade por cada resposta de oração. Sustente com honra aqueles que se dedicam ao ensino e cuidado espiritual da igreja.'
  },

  // --- Levítico 8 ---
  {
    book: 'Levítico',
    chapter: 8,
    section_order: 1,
    section_title: 'A Ordenação de Arão e seus Filhos perante a Congregação',
    verse_range: '1-36',
    biblical_text: 'Moisés lava Arão e seus filhos com água, veste-os com as vestes sagradas, unge o Tabernáculo e aplica o sangue do carneiro da consagração sobre a orelha direita, o polegar direito e o pé direito dos sacerdotes.',
    exposition: 'A consagração sacerdotal afeta os sentidos e as ações do servo: o sangue na orelha para ouvir a Deus, na mão para agir com justiça e no pé para caminhar em santidade. Os sacerdotes permanecem sete dias à porta da Tenda, aguardando a plena investidura.',
    life_application: 'A vocação cristã exige ouvidos atentos à voz de Deus, mãos ativas no bem e passos firmes na verdade. Consagre seus sentidos e talentos ao serviço do Senhor.'
  },

  // --- Levítico 9 ---
  {
    book: 'Levítico',
    chapter: 9,
    section_order: 1,
    section_title: 'A Inauguração do Culto e a Descida do Fogo da Glória',
    verse_range: '1-24',
    biblical_text: 'No oitavo dia, Arão oferece sacrifícios por si e pelo povo e abençoa a congregação. A glória do Senhor aparece a todo o povo, e sai fogo de diante do Senhor consumindo o holocausto sobre o altar, levando o povo a prostrar-se em júbilo.',
    exposition: 'A obediência estrita às instruções divinas culmina na manifestação visível da presença do Senhor. O fogo que desce do céu é o selo de aprovação soberana da adoração sincera e sacrificial de Israel.',
    life_application: 'Quando vivemos em conformidade com a Palavra de Deus, a presença do Senhor se manifesta com poder e graça em nosso meio, despertando alegria e reverência genuínas.'
  },

  // --- Levítico 10 ---
  {
    book: 'Levítico',
    chapter: 10,
    section_order: 1,
    section_title: 'O Fogo Estranho de Nadabe e Abiú: Santidade Inegociável',
    verse_range: '1-20',
    biblical_text: 'Nadabe e Abiú trazem fogo estranho não ordenado perante o Senhor e morrem consumidos; Moisés declara a Arão: \'Serei santificado naqueles que se chegam a mim\'; Arão se cala e o sacerdócio é advertido contra o uso de bebidas alcoólicas no santuário.',
    exposition: 'Imediatamente após a glória do capítulo 9 surge a tragédia da irreverência. Nadabe e Abiú trataram o sagrado com leviandade, inovando onde Deus já havia determinado a ordem. O silêncio doloroso de Arão reconhece a justiça da santidade de Deus.',
    life_application: 'Não brinque com as coisas de Deus nem substitua o temor reverente por entretenimento profano ou presunção humana. Deus deve ser santificado na vida de todos os Seus servos.'
  },

  // --- Capítulos 11 a 27 preservados ---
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

// 3. Execução em transação: Exclusão prévia de Levítico e re-inserção limpa
const runFix = db.transaction(() => {
  // Limpeza de todos os registros anteriores de Levítico
  const deleted = db.prepare('DELETE FROM book_expositions WHERE book = ?').run('Levítico');
  console.log(`🧹 Removidos ${deleted.changes} registros antigos de 'Levítico'.`);

  const insertExposition = db.prepare(`
    INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of leviticoExpositions) {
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
    console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
  }
});

runFix();

const totalLevitico = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Levítico') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Levítico') as { chapter: number }[];

console.log('\n🎉 Fix de Levítico concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Levítico: ${totalLevitico.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
