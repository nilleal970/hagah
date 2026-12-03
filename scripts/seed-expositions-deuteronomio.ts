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

// Deuteronômio possui 34 capítulos
// Mapeamento canônico dos 10 blocos com versículos de cada capítulo
const deuteronomioExpositions: ExpositionSeed[] = [
  // --- Bloco 1: Deuteronômio 1 a 3 ---
  // "O Retrospecto no Deserto e as Lições da Soberania"
  {
    book: 'Deuteronômio',
    chapter: 1,
    section_order: 1,
    section_title: 'O Retrospecto no Deserto e as Lições da Soberania',
    verse_range: '1-46',
    biblical_text: 'Moisés recapitula a jornada desde o Horebe até as campinas de Moabe, lembrando a escolha dos juízes, a falha trágica dos espias em Cades e as vitórias concedidas sobre Seom e Ogue.',
    exposition: 'A memória histórica é ferramenta vital de saúde espiritual. Moisés recorda à nova geração que a disciplina no deserto não foi abandono, mas pedagogia divina para ensiná-los a crer que Deus luta pelo Seu povo.',
    life_application: 'Lembre-se do caminho pelo qual Deus o conduziu até aqui. As vitórias passadas são memoriais vivos de que Ele permanecerá fiel diante dos novos desafios.'
  },
  {
    book: 'Deuteronômio',
    chapter: 2,
    section_order: 1,
    section_title: 'O Retrospecto no Deserto e as Lições da Soberania',
    verse_range: '1-37',
    biblical_text: 'Moisés recapitula a jornada desde o Horebe até as campinas de Moabe, lembrando a escolha dos juízes, a falha trágica dos espias em Cades e as vitórias concedidas sobre Seom e Ogue.',
    exposition: 'A memória histórica é ferramenta vital de saúde espiritual. Moisés recorda à nova geração que a disciplina no deserto não foi abandono, mas pedagogia divina para ensiná-los a crer que Deus luta pelo Seu povo.',
    life_application: 'Lembre-se do caminho pelo qual Deus o conduziu até aqui. As vitórias passadas são memoriais vivos de que Ele permanecerá fiel diante dos novos desafios.'
  },
  {
    book: 'Deuteronômio',
    chapter: 3,
    section_order: 1,
    section_title: 'O Retrospecto no Deserto e as Lições da Soberania',
    verse_range: '1-29',
    biblical_text: 'Moisés recapitula a jornada desde o Horebe até as campinas de Moabe, lembrando a escolha dos juízes, a falha trágica dos espias em Cades e as vitórias concedidas sobre Seom e Ogue.',
    exposition: 'A memória histórica é ferramenta vital de saúde espiritual. Moisés recorda à nova geração que a disciplina no deserto não foi abandono, mas pedagogia divina para ensiná-los a crer que Deus luta pelo Seu povo.',
    life_application: 'Lembre-se do caminho pelo qual Deus o conduziu até aqui. As vitórias passadas são memoriais vivos de que Ele permanecerá fiel diante dos novos desafios.'
  },

  // --- Bloco 2: Deuteronômio 4 ---
  // "A Exortação à Obediência e a Singularidade de Deus"
  {
    book: 'Deuteronômio',
    chapter: 4,
    section_order: 1,
    section_title: 'A Exortação à Obediência e a Singularidade de Deus',
    verse_range: '1-49',
    biblical_text: 'Moisés adverte contra acrescentar ou subtrair preceitos da Lei, lembra o fogo no Horebe sem qualquer imagem visível e proclama: \'Só o Senhor é Deus, em cima no céu e embaixo na terra; nenhum outro há\'.',
    exposition: 'A singularidade de Javé proíbe qualquer tentativa de representação idolátrica. A fidelidade aos Seus mandamentos é a fonte de sabedoria e discernimento de Israel perante as demais nações da terra.',
    life_application: 'Não dilua os princípios da Palavra de Deus para agradar a cultura. A verdade bíblica vivida com integridade é o maior testemunho de sabedoria cristã perante o mundo.'
  },

  // --- Bloco 3: Deuteronômio 5 a 6 ---
  // "O Shemá de Israel: Amarás o Senhor com Todo o Teu Coração"
  {
    book: 'Deuteronômio',
    chapter: 5,
    section_order: 1,
    section_title: 'O Shemá de Israel: Amarás o Senhor com Todo o Teu Coração',
    verse_range: '1-33',
    biblical_text: 'A repetição dos Dez Mandamentos seguida da magna confissão da fé: \'Ouve, Israel, o Senhor nosso Deus é o único Senhor. Amarás, pois, o Senhor teu Deus de todo o teu coração, de toda a tua alma e de todas as tuas forças\'.',
    exposition: 'O Shemá (Dt 6:4-9) é o coração teológico da fé bíblica, reafirmado por Jesus como o maior mandamento. O monoteísmo bíblico não é mera teoria, mas compromisso apaixonado e prático que deve ser ensinado aos filhos em todos os momentos do dia.',
    life_application: 'A verdadeira espiritualidade começa no coração e se manifesta no lar. Ensine os caminhos de Deus na rotina diária e ame o Senhor com integridade de vida.'
  },
  {
    book: 'Deuteronômio',
    chapter: 6,
    section_order: 1,
    section_title: 'O Shemá de Israel: Amarás o Senhor com Todo o Teu Coração',
    verse_range: '1-25',
    biblical_text: 'A repetição dos Dez Mandamentos seguida da magna confissão da fé: \'Ouve, Israel, o Senhor nosso Deus é o único Senhor. Amarás, pois, o Senhor teu Deus de todo o teu coração, de toda a tua alma e de todas as tuas forças\'.',
    exposition: 'O Shemá (Dt 6:4-9) é o coração teológico da fé bíblica, reafirmado por Jesus como o maior mandamento. O monoteísmo bíblico não é mera teoria, mas compromisso apaixonado e prático que deve ser ensinado aos filhos em todos os momentos do dia.',
    life_application: 'A verdadeira espiritualidade começa no coração e se manifesta no lar. Ensine os caminhos de Deus na rotina diária e ame o Senhor com integridade de vida.'
  },

  // --- Bloco 4: Deuteronômio 7 a 8 ---
  // "A Escolha pela Graça e o Perigo do Orgulho na Fartura"
  {
    book: 'Deuteronômio',
    chapter: 7,
    section_order: 1,
    section_title: 'A Escolha pela Graça e o Perigo do Orgulho na Fartura',
    verse_range: '1-26',
    biblical_text: 'Não foi por serdes mais numerosos que o Senhor vos amou, mas por amor a vós... O Senhor te sustentou com o maná para te dar a entender que não só de pão viverá o homem... Guarda-te para que não digas: A minha força adquiriu estas riquezas.',
    exposition: 'Deus destrói toda pretensão de mérito próprio: a eleição de Israel é ato de pura graça. O capítulo 8 alerta solenemente contra a armadilha do esquecimento de Deus após as conquistas e a prosperidade material.',
    life_application: 'Nunca atribua à sua própria capacidade ou mérito aquilo que foi fruto da graça e da bondade de Deus. Na escassez ou na abundância, viva na dependência da Palavra do Criador.'
  },
  {
    book: 'Deuteronômio',
    chapter: 8,
    section_order: 1,
    section_title: 'A Escolha pela Graça e o Perigo do Orgulho na Fartura',
    verse_range: '1-20',
    biblical_text: 'Não foi por serdes mais numerosos que o Senhor vos amou, mas por amor a vós... O Senhor te sustentou com o maná para te dar a entender que não só de pão viverá o homem... Guarda-te para que não digas: A minha força adquiriu estas riquezas.',
    exposition: 'Deus destrói toda pretensão de mérito próprio: a eleição de Israel é ato de pura graça. O capítulo 8 alerta solenemente contra a armadilha do esquecimento de Deus após as conquistas e a prosperidade material.',
    life_application: 'Nunca atribua à sua própria capacidade ou mérito aquilo que foi fruto da graça e da bondade de Deus. Na escassez ou na abundância, viva na dependência da Palavra do Criador.'
  },

  // --- Bloco 5: Deuteronômio 9 a 11 ---
  // "A Graça que Restaura e o Clamor por Amor e Serviço"
  {
    book: 'Deuteronômio',
    chapter: 9,
    section_order: 1,
    section_title: 'A Graça que Restaura e o Clamor por Amor e Serviço',
    verse_range: '1-29',
    biblical_text: 'Moisés lembra que o povo era de dura cerviz ao fazer o bezerro no Sinai; recorda a oração intercessória e resume a exigência divina: \'Que requer de ti o Senhor, senão que temas, andes em todos os seus caminhos, o ames e sirvas de todo o coração?\'',
    exposition: 'A posse da terra não é prêmio de justiça humana, pois o povo merecia condenação no bezerro de ouro. A graça restauradora é a única razão de estarem de pé, convocando-os a circuncidar o prepúcio do coração e amar ao estrangeiro.',
    life_application: 'A humildade brota da consciência de que somos salvos pela graça imerecida. Deixe de lado a dureza do coração e sirva a Deus e ao próximo com gratidão e compaixão.'
  },
  {
    book: 'Deuteronômio',
    chapter: 10,
    section_order: 1,
    section_title: 'A Graça que Restaura e o Clamor por Amor e Serviço',
    verse_range: '1-22',
    biblical_text: 'Moisés lembra que o povo era de dura cerviz ao fazer o bezerro no Sinai; recorda a oração intercessória e resume a exigência divina: \'Que requer de ti o Senhor, senão que temas, andes em todos os seus caminhos, o ames e sirvas de todo o coração?\'',
    exposition: 'A posse da terra não é prêmio de justiça humana, pois o povo merecia condenação no bezerro de ouro. A graça restauradora é a única razão de estarem de pé, convocando-os a circuncidar o prepúcio do coração e amar ao estrangeiro.',
    life_application: 'A humildade brota da consciência de que somos salvos pela graça imerecida. Deixe de lado a dureza do coração e sirva a Deus e ao próximo com gratidão e compaixão.'
  },
  {
    book: 'Deuteronômio',
    chapter: 11,
    section_order: 1,
    section_title: 'A Graça que Restaura e o Clamor por Amor e Serviço',
    verse_range: '1-32',
    biblical_text: 'Moisés lembra que o povo era de dura cerviz ao fazer o bezerro no Sinai; recorda a oração intercessória e resume a exigência divina: \'Que requer de ti o Senhor, senão que temas, andes em todos os seus caminhos, o ames e sirvas de todo o coração?\'',
    exposition: 'A posse da terra não é prêmio de justiça humana, pois o povo merecia condenação no bezerro de ouro. A graça restauradora é a única razão de estarem de pé, convocando-os a circuncidar o prepúcio do coração e amar ao estrangeiro.',
    life_application: 'A humildade brota da consciência de que somos salvos pela graça imerecida. Deixe de lado a dureza do coração e sirva a Deus e ao próximo com gratidão e compaixão.'
  },

  // --- Bloco 6: Deuteronômio 12 a 18 ---
  // "O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa"
  {
    book: 'Deuteronômio',
    chapter: 12,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-32',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 13,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-18',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 14,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-29',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 15,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-23',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 16,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-22',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 17,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-20',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },
  {
    book: 'Deuteronômio',
    chapter: 18,
    section_order: 1,
    section_title: 'O Código da Aliança: Santuário Central, Pureza Ética e Liderança Justa',
    verse_range: '1-22',
    biblical_text: 'Ordenações sobre o lugar exclusivo de adoração escolhido pelo Senhor, advertências contra falsos profetas, leis sobre dízimos para sustento dos pobres e levitas, o ano do perdão das dívidas e as normas para reis, sacerdotes e profetas.',
    exposition: 'A adoração verdadeira exige centralidade e ruptura radical com práticas sincréticas pagãs. A liderança comunitária é submetida a limites estritos: o rei não pode multiplicar cavalos, ouro ou esposas, devendo ler o livro da Lei diariamente.',
    life_application: 'O poder terreno deve estar subordinado à autoridade da Palavra de Deus. Cultive uma liderança que sirva com humildade, sobriedade e transparência ética.'
  },

  // --- Bloco 7: Deuteronômio 19 a 26 ---
  // "A Justiça Social, a Dignidade Humana e as Primícias da Terra"
  {
    book: 'Deuteronômio',
    chapter: 19,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-21',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 20,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-20',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 21,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-23',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 22,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-30',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 23,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-25',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 24,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-22',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 25,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-19',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },
  {
    book: 'Deuteronômio',
    chapter: 26,
    section_order: 1,
    section_title: 'A Justiça Social, a Dignidade Humana e as Primícias da Terra',
    verse_range: '1-19',
    biblical_text: 'Prescrições sobre cidades de refúgio, limites de testemunhas no tribunal, leis de conduta na guerra, respeito à dignidade matrimonial e proteção dos vulneráveis (órfão, viúva e estrangeiro), culminando na solene declaração das primícias.',
    exposition: 'A legislação bíblica destaca-se pela proteção contínua dos mais fracos contra abusos de poder e usura. Ao ofertar as primícias, o crente confessa publicamente: \'Fui um arameu errante, mas o Senhor me livrou e me trouxe a esta terra de leite e mel\'.',
    life_application: 'A verdadeira fé se expressa em atos de acolhimento e defesa dos vulneráveis. Não retenha o que pertence ao sustento do próximo e exercite a generosidade com alegria.'
  },

  // --- Bloco 8: Deuteronômio 27 a 28 ---
  // "As Bênçãos no Monte Gerizim e as Advertências no Monte Ebal"
  {
    book: 'Deuteronômio',
    chapter: 27,
    section_order: 1,
    section_title: 'As Bênçãos no Monte Gerizim e as Advertências no Monte Ebal',
    verse_range: '1-26',
    biblical_text: 'Se ouvires atentamente a voz do Senhor teu Deus, virão sobre ti e te alcançarão todas estas bênçãos... Mas, se não deres ouvidos, virão sobre ti todas as maldições...',
    exposition: 'A aliança comporta bênçãos extraordinárias de paz, fertilidade e segurança para a obediência, bem como advertências profundas sobre o cativeiro e a dispersão que se seguiriam à apostasia obstinada.',
    life_application: 'Nossas escolhas diárias determinam o ambiente onde plantamos a nossa vida. Escolha o caminho da fidelidade e colha a paz duradoura da aliança com Deus.'
  },
  {
    book: 'Deuteronômio',
    chapter: 28,
    section_order: 1,
    section_title: 'As Bênçãos no Monte Gerizim e as Advertências no Monte Ebal',
    verse_range: '1-68',
    biblical_text: 'Se ouvires atentamente a voz do Senhor teu Deus, virão sobre ti e te alcançarão todas estas bênçãos... Mas, se não deres ouvidos, virão sobre ti todas as maldições...',
    exposition: 'A aliança comporta bênçãos extraordinárias de paz, fertilidade e segurança para a obediência, bem como advertências profundas sobre o cativeiro e a dispersão que se seguiriam à apostasia obstinada.',
    life_application: 'Nossas escolhas diárias determinam o ambiente onde plantamos a nossa vida. Escolha o caminho da fidelidade e colha a paz duradoura da aliança com Deus.'
  },

  // --- Bloco 9: Deuteronômio 29 a 30 ---
  // "A Escolha Solene: Põe Diante de Ti a Vida e a Morte"
  {
    book: 'Deuteronômio',
    chapter: 29,
    section_order: 1,
    section_title: 'A Escolha Solene: Põe Diante de Ti a Vida e a Morte',
    verse_range: '1-29',
    biblical_text: 'As coisas encobertas pertencem ao Senhor, mas as reveladas pertencem a nós e a nossos filhos... Os céus e a terra tomo hoje por testemunhas contra vós: pus diante de ti a vida e a morte, a bênção e a maldição; escolhe, pois, a vida, para que vivas.',
    exposition: 'Moisés convoca a consciência de Israel para uma escolha lúcida e intransferível. A palavra não está longe nem inacessível nos céus ou além dos mares; ela está perto, na boca e no coração para ser vivida na prática.',
    life_application: 'A decisão da fé é pessoal, diária e prática. Escolha Cristo, escolha a vida e viva em submissão amorosa à vontade soberana de Deus.'
  },
  {
    book: 'Deuteronômio',
    chapter: 30,
    section_order: 1,
    section_title: 'A Escolha Solene: Põe Diante de Ti a Vida e a Morte',
    verse_range: '1-20',
    biblical_text: 'As coisas encobertas pertencem ao Senhor, mas as reveladas pertencem a nós e a nossos filhos... Os céus e a terra tomo hoje por testemunhas contra vós: pus diante de ti a vida e a morte, a bênção e a maldição; escolhe, pois, a vida, para que vivas.',
    exposition: 'Moisés convoca a consciência de Israel para uma escolha lúcida e intransferível. A palavra não está longe nem inacessível nos céus ou além dos mares; ela está perto, na boca e no coração para ser vivida na prática.',
    life_application: 'A decisão da fé é pessoal, diária e prática. Escolha Cristo, escolha a vida e viva em submissão amorosa à vontade soberana de Deus.'
  },

  // --- Bloco 10: Deuteronômio 31 a 34 ---
  // "A Investidura de Josué, o Cântico de Moisés e o Sepultamento no Nebo"
  {
    book: 'Deuteronômio',
    chapter: 31,
    section_order: 1,
    section_title: 'A Investidura de Josué, o Cântico de Moisés e o Sepultamento no Nebo',
    verse_range: '1-30',
    biblical_text: 'Moisés encoraja Josué: \'Sê forte e corajoso; o Senhor mesmo vai adiante de ti\'. Moisés sobe ao monte Nebo, contempla toda a terra prometida e morre aos 120 anos, sepultado pelas mãos do próprio Deus. \'Nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face\'.',
    exposition: 'O Pentateuco encerra com a gloriosa passagem de bastão para Josué e o adeus solene do maior líder do Antigo Testamento. Moisés conclui a sua missão sem entrar fisicamente em Canaã terrena, mas descansando na fidelidade do Deus a quem serviu com integridade incomparável.',
    life_application: 'Líderes passam, governos mudam e as gerações se sucedem, mas a Palavra e o propósito de Deus permanecem para sempre. Termine a sua jornada com fidelidade e confiança no Deus eterno.'
  },
  {
    book: 'Deuteronômio',
    chapter: 32,
    section_order: 1,
    section_title: 'A Investidura de Josué, o Cântico de Moisés e o Sepultamento no Nebo',
    verse_range: '1-52',
    biblical_text: 'Moisés encoraja Josué: \'Sê forte e corajoso; o Senhor mesmo vai adiante de ti\'. Moisés sobe ao monte Nebo, contempla toda a terra prometida e morre aos 120 anos, sepultado pelas mãos do próprio Deus. \'Nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face\'.',
    exposition: 'O Pentateuco encerra com a gloriosa passagem de bastão para Josué e o adeus solene do maior líder do Antigo Testamento. Moisés conclui a sua missão sem entrar fisicamente em Canaã terrena, mas descansando na fidelidade do Deus a quem serviu com integridade incomparável.',
    life_application: 'Líderes passam, governos mudam e as gerações se sucedem, mas a Palavra e o propósito de Deus permanecem para sempre. Termine a sua jornada com fidelidade e confiança no Deus eterno.'
  },
  {
    book: 'Deuteronômio',
    chapter: 33,
    section_order: 1,
    section_title: 'A Investidura de Josué, o Cântico de Moisés e o Sepultamento no Nebo',
    verse_range: '1-29',
    biblical_text: 'Moisés encoraja Josué: \'Sê forte e corajoso; o Senhor mesmo vai adiante de ti\'. Moisés sobe ao monte Nebo, contempla toda a terra prometida e morre aos 120 anos, sepultado pelas mãos do próprio Deus. \'Nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face\'.',
    exposition: 'O Pentateuco encerra com a gloriosa passagem de bastão para Josué e o adeus solene do maior líder do Antigo Testamento. Moisés conclui a sua missão sem entrar fisicamente em Canaã terrena, mas descansando na fidelidade do Deus a quem serviu com integridade incomparável.',
    life_application: 'Líderes passam, governos mudam e as gerações se sucedem, mas a Palavra e o propósito de Deus permanecem para sempre. Termine a sua jornada com fidelidade e confiança no Deus eterno.'
  },
  {
    book: 'Deuteronômio',
    chapter: 34,
    section_order: 1,
    section_title: 'A Investidura de Josué, o Cântico de Moisés e o Sepultamento no Nebo',
    verse_range: '1-12',
    biblical_text: 'Moisés encoraja Josué: \'Sê forte e corajoso; o Senhor mesmo vai adiante de ti\'. Moisés sobe ao monte Nebo, contempla toda a terra prometida e morre aos 120 anos, sepultado pelas mãos do próprio Deus. \'Nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face\'.',
    exposition: 'O Pentateuco encerra com a gloriosa passagem de bastão para Josué e o adeus solene do maior líder do Antigo Testamento. Moisés conclui a sua missão sem entrar fisicamente em Canaã terrena, mas descansando na fidelidade do Deus a quem serviu com integridade incomparável.',
    life_application: 'Líderes passam, governos mudam e as gerações se sucedem, mas a Palavra e o propósito de Deus permanecem para sempre. Termine a sua jornada com fidelidade e confiança no Deus eterno.'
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

insertMany(deuteronomioExpositions);

const totalDeuteronomio = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Deuteronômio') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Deuteronômio') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de Deuteronômio concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Deuteronômio: ${totalDeuteronomio.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Deuteronômio: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Pentateuco Completo na base (${allBooks.length} livros): ${allBooks.map(b => b.book).join(', ')}\n`);
