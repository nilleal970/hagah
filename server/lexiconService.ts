import db from './db/index.js';
import { BIBLE_BOOKS } from './booksData.js';

export interface LexiconEntry {
  strong: string;
  word: string;
  transliteration: string;
  meaning: string;
  language: 'Hebrew' | 'Greek';
  keywords?: string[];
}

const INITIAL_LEXICON_ENTRIES: (LexiconEntry & { keywords: string[] })[] = [
  // ==========================================
  // ANTIGO TESTAMENTO — HEBRAICO (Strong H)
  // ==========================================
  {
    strong: 'H3068',
    word: 'יְהוָה',
    transliteration: 'Yahweh',
    meaning:
      'O Senhor, Aquele que É por si mesmo (Eu Sou). O Nome pessoal e pactual de Deus, revelando Sua fidelidade imutável, presença redentora e soberania sobre a história.',
    language: 'Hebrew',
    keywords: ['senhor', 'jeová', 'yahweh', 'eterno', 'soberano'],
  },
  {
    strong: 'H430',
    word: 'אֱלֹהִים',
    transliteration: 'Elohim',
    meaning:
      'Deus Supremo, Criador Todo-Poderoso. Plural majestático que expressa a plenitude de poder, autoridade cósmica e transcendência divina.',
    language: 'Hebrew',
    keywords: ['deus', 'criador', 'altíssimo', 'poderoso', 'divino'],
  },
  {
    strong: 'H2617',
    word: 'חֶסֶד',
    transliteration: 'Hesed',
    meaning:
      'Benignidade leal, amor pactual inabalável e misericórdia fiel. Descreve a bondade ativa de Deus que jamais abandona a aliança firmada com o Seu povo.',
    language: 'Hebrew',
    keywords: ['benignidade', 'misericórdia', 'bondade', 'amor', 'compaixão', 'fiel'],
  },
  {
    strong: 'H7965',
    word: 'שָׁלוֹם',
    transliteration: 'Shalom',
    meaning:
      'Paz integral, plenitude, harmonia, prosperidade espiritual e completude. Não é apenas ausência de conflito, mas restauração plena sob o governo de Deus.',
    language: 'Hebrew',
    keywords: ['paz', 'descanso', 'tranquilidade', 'repouso', 'segurança', 'prosperidade'],
  },
  {
    strong: 'H1285',
    word: 'בְּרִית',
    transliteration: 'Berit',
    meaning:
      'Aliança, concerto ou pacto solene. Compromisso sagrado estabelecido por Deus mediante promessa e sangue, criando comunhão duradoura.',
    language: 'Hebrew',
    keywords: ['aliança', 'concerto', 'pacto', 'promessa', 'juramento'],
  },
  {
    strong: 'H7462',
    word: 'רָעָה',
    transliteration: "Ra'ah",
    meaning:
      'Apascentar, pastorear, nutrir, guiar e proteger o rebanho. Evoca o cuidado contínuo do pastor que provê alimento, direção e defesa às ovelhas.',
    language: 'Hebrew',
    keywords: ['pastor', 'apascenta', 'rebanho', 'ovelhas', 'guia', 'pasto'],
  },
  {
    strong: 'H2637',
    word: 'חָסֵר',
    transliteration: 'Chaser',
    meaning:
      'Faltar, carecer, diminuir ou sofrer necessidade. Quando negado ("nada me faltará"), declara a suficiência absoluta da provisão divina.',
    language: 'Hebrew',
    keywords: ['faltará', 'falta', 'necessidade', 'carecer', 'sustento'],
  },
  {
    strong: 'H5315',
    word: 'נֶפֶשׁ',
    transliteration: 'Nephesh',
    meaning:
      'Alma, vida interior, fôlego vital, a pessoa integral com seus afetos, sede espiritual e anseios profundos diante de Deus.',
    language: 'Hebrew',
    keywords: ['alma', 'vida', 'vivente', 'coração', 'ser', 'refrigera'],
  },
  {
    strong: 'H7307',
    word: 'רוּחַ',
    transliteration: 'Ruach',
    meaning:
      'Espírito, sopro, vento divino. Indica a força vivificadora e invisível do Espírito de Deus que cria, renova e capacita.',
    language: 'Hebrew',
    keywords: ['espírito', 'sopro', 'vento', 'fôlego'],
  },
  {
    strong: 'H8451',
    word: 'תּוֹרָה',
    transliteration: 'Torah',
    meaning:
      'Instrução divina, lei, direção paterna (da raiz "lançar/apontar o alvo"). É a revelação amorosa de Deus que ensina o homem a caminhar na luz.',
    language: 'Hebrew',
    keywords: ['lei', 'mandamento', 'mandamentos', 'ensino', 'instrução', 'estatutos', 'preceitos'],
  },
  {
    strong: 'H6666',
    word: 'צְדָקָה',
    transliteration: 'Tsedaqah',
    meaning:
      'Justiça, retidão relacional e integridade fiel. Reflete o padrão reto do caráter de Deus manifestado em juízos justos e veredas de retidão.',
    language: 'Hebrew',
    keywords: ['justiça', 'justo', 'justos', 'retidão', 'reto', 'veredas'],
  },
  {
    strong: 'H530',
    word: 'אֱמוּנָה',
    transliteration: 'Emunah',
    meaning:
      'Firmeza, fidelidade, verdade confiável e fé perseverante. Da mesma raiz de "Amém", aponta para aquilo que é sólido e inabalável.',
    language: 'Hebrew',
    keywords: ['fidelidade', 'verdade', 'fé', 'firme', 'confiança', 'confiar'],
  },
  {
    strong: 'H3519',
    word: 'כָּבוֹד',
    transliteration: 'Kavod',
    meaning:
      'Glória, peso de majestade, honra e esplendor radiante. Designa a manifestação tangível da presença e dignidade suprema de Deus.',
    language: 'Hebrew',
    keywords: ['glória', 'honra', 'majestade', 'esplendor', 'nome'],
  },
  {
    strong: 'H1697',
    word: 'דָּבָר',
    transliteration: 'Davar',
    meaning:
      'Palavra, decreto eficaz, promessa viva. No pensamento hebraico, a palavra de Deus não é mero som, mas poder criador que cumpre o que anuncia.',
    language: 'Hebrew',
    keywords: ['palavra', 'palavras', 'disse', 'voz', 'decreto', 'falou'],
  },
  {
    strong: 'H3820',
    word: 'לֵב',
    transliteration: 'Lev',
    meaning:
      'Coração, mente, homem interior. Na antropologia bíblica, é o centro do intelecto, da vontade moral, das emoções e das decisões espirituais.',
    language: 'Hebrew',
    keywords: ['coração', 'mente', 'pensamento', 'íntimo', 'interior'],
  },
  {
    strong: 'H3444',
    word: 'יְשׁוּעָה',
    transliteration: 'Yeshuah',
    meaning:
      'Salvação, livramento, vitória e socorro divino. Raiz do nome de Jesus (Yeshua), expressando o resgate soberano operado por Deus.',
    language: 'Hebrew',
    keywords: ['salvação', 'socorro', 'livramento', 'livrar', 'salvar', 'refúgio'],
  },
  {
    strong: 'H6918',
    word: 'קָדוֹשׁ',
    transliteration: 'Qadosh',
    meaning:
      'Santo, sagrado, separado e puro. Expressa a absoluta pureza moral e transcendência de Deus, bem como a consagração do Seu povo.',
    language: 'Hebrew',
    keywords: ['santo', 'santuário', 'santidade', 'consagrado', 'puro'],
  },
  {
    strong: 'H1254',
    word: 'בָּרָא',
    transliteration: 'Bara',
    meaning:
      'Criar do nada (ex nihilo), trazer à existência algo novo. Verbo usado nas Escrituras exclusivamente com Deus como sujeito criador.',
    language: 'Hebrew',
    keywords: ['criou', 'princípio', 'céus', 'terra', 'obra', 'fez'],
  },
  {
    strong: 'H1870',
    word: 'דֶּרֶךְ',
    transliteration: 'Derekh',
    meaning:
      'Caminho, estrada, jornada ou conduta moral de vida. Representa a direção espiritual escolhida pelo ser humano diante de Deus.',
    language: 'Hebrew',
    keywords: ['caminho', 'caminhos', 'vereda', 'andar', 'passos', 'jornada'],
  },
  {
    strong: 'H2451',
    word: 'חָכְמָה',
    transliteration: 'Chokmah',
    meaning:
      'Sabedoria prática e espiritual. Habilidade divinamente concedida para viver de modo reto, discernindo a ordem moral de Deus no mundo.',
    language: 'Hebrew',
    keywords: ['sabedoria', 'sábio', 'prudência', 'entendimento', 'conhecimento', 'temor'],
  },

  // ==========================================
  // NOVO TESTAMENTO — GREGO (Strong G)
  // ==========================================
  {
    strong: 'G2316',
    word: 'θεός',
    transliteration: 'Theos',
    meaning:
      'Deus único, supremo e verdadeiro. No Novo Testamento, revela o Pai eterno que Se deu a conhecer plenamente em Jesus Cristo pelo Espírito.',
    language: 'Greek',
    keywords: ['deus', 'pai', 'altíssimo', 'criador', 'divino'],
  },
  {
    strong: 'G3056',
    word: 'λόγος',
    transliteration: 'Logos',
    meaning:
      'Verbo, Palavra viva, razão eterna e autoexpressão pessoal de Deus. Em João 1, identifica o próprio Filho eterno encarnado.',
    language: 'Greek',
    keywords: ['verbo', 'palavra', 'disse', 'evangelho', 'ensino', 'mensagem'],
  },
  {
    strong: 'G26',
    word: 'ἀγάπη',
    transliteration: 'Agape',
    meaning:
      'Amor sacrificial, incondicional e abnegado. É o amor que emana da própria natureza de Deus e se entrega pelo bem do amado na cruz.',
    language: 'Greek',
    keywords: ['amor', 'amou', 'amar', 'amados', 'caridade', 'ama'],
  },
  {
    strong: 'G5485',
    word: 'χάρις',
    transliteration: 'Charis',
    meaning:
      'Graça, favor imerecido e dom gratuito de Deus. Poder redentor que perdoa o pecador, justifica gratuitamente e transforma o coração.',
    language: 'Greek',
    keywords: ['graça', 'favor', 'dom', 'gratuitamente', 'benignidade', 'misericórdia'],
  },
  {
    strong: 'G4102',
    word: 'πίστις',
    transliteration: 'Pistis',
    meaning:
      'Fé, confiança plena, convicção espiritual e fidelidade. Adesão viva do coração à pessoa e à obra consumada de Jesus Cristo.',
    language: 'Greek',
    keywords: ['fé', 'crer', 'crê', 'creem', 'confiança', 'fiel', 'fiéis'],
  },
  {
    strong: 'G4151',
    word: 'πνεῦμα',
    transliteration: 'Pneuma',
    meaning:
      'Espírito, sopro sagrado. Designa o Espírito Santo Consolador, que regenera, habita, ilumina e santifica a Igreja de Cristo.',
    language: 'Greek',
    keywords: ['espírito', 'espiritual', 'consolador', 'sopro'],
  },
  {
    strong: 'G1515',
    word: 'εἰρήνη',
    transliteration: 'Eirene',
    meaning:
      'Paz reconciliadora, harmonia interior e comunhão restaurada com Deus por meio do sacrifício de Cristo (equivalente grego do hebraico Shalom).',
    language: 'Greek',
    keywords: ['paz', 'reconciliação', 'descanso', 'tranquilidade'],
  },
  {
    strong: 'G1343',
    word: 'δικαιοσύνη',
    transliteration: 'Dikaiosyne',
    meaning:
      'Justiça divina, retidão e justificação. O estado de aprovação diante de Deus concedido pela fé em Cristo e manifesto em vida santa.',
    language: 'Greek',
    keywords: ['justiça', 'justo', 'justificados', 'justificação', 'retidão'],
  },
  {
    strong: 'G4991',
    word: 'σωτηρία',
    transliteration: 'Soteria',
    meaning:
      'Salvação, libertação eterna, cura e preservação integral. Abrange o perdão dos pecados, a regeneração presente e a glorificação futura.',
    language: 'Greek',
    keywords: ['salvação', 'salvo', 'salvos', 'salvar', 'salvador', 'redenção'],
  },
  {
    strong: 'G225',
    word: 'ἀλήθεια',
    transliteration: 'Aletheia',
    meaning:
      'Verdade desvelada, realidade autêntica e eterna de Deus revelada em Cristo ("Eu sou o caminho, a verdade e a vida").',
    language: 'Greek',
    keywords: ['verdade', 'verdadeiro', 'sinceridade', 'fiel'],
  },
  {
    strong: 'G2222',
    word: 'ζωή',
    transliteration: 'Zoe',
    meaning:
      'Vida plena, espiritual e eterna. Diferente de "bios" (vida biológica), Zoe refere-se à própria qualidade da vida incriada de Deus comunicada aos crentes.',
    language: 'Greek',
    keywords: ['vida', 'eterna', 'viver', 'vivo', 'vivificou'],
  },
  {
    strong: 'G1391',
    word: 'δόξα',
    transliteration: 'Doxa',
    meaning:
      'Glória, esplendor radiante, majestade e louvor. A manifestação luminosa da perfeição de Deus na face de Jesus Cristo.',
    language: 'Greek',
    keywords: ['glória', 'glorificado', 'honra', 'majestade', 'esplendor', 'luz'],
  },
  {
    strong: 'G2962',
    word: 'κύριος',
    transliteration: 'Kyrios',
    meaning:
      'Senhor, Mestre soberano e Soberano absoluto. Título supremo atribuído a Jesus ressurreto (correspondente a Yahweh na Septuaginta).',
    language: 'Greek',
    keywords: ['senhor', 'mestre', 'soberano', 'rei'],
  },
  {
    strong: 'G5547',
    word: 'Χριστός',
    transliteration: 'Christos',
    meaning:
      'Cristo, o Ungido (equivalente ao hebraico Mashiach / Messias). O enviado consagrado pelo Pai como Rei, Sacerdote e Profeta eterno.',
    language: 'Greek',
    keywords: ['cristo', 'jesus', 'messias', 'ungido', 'filho'],
  },
  {
    strong: 'G1577',
    word: 'ἐκκλησία',
    transliteration: 'Ekklesia',
    meaning:
      'Igreja, assembleia dos chamados para fora. Comunidade redimida pelo sangue de Cristo, reunida como Corpo vivo e templo do Espírito.',
    language: 'Greek',
    keywords: ['igreja', 'igrejas', 'irmãos', 'corpo', 'comunhão', 'santos'],
  },
  {
    strong: 'G3341',
    word: 'μετάνοια',
    transliteration: 'Metanoia',
    meaning:
      'Arrependimento genuíno, mudança profunda de mente, coração e propósito, voltando-se do pecado para Deus em obediência.',
    language: 'Greek',
    keywords: ['arrependei', 'arrependimento', 'conversão', 'pecado', 'pecados', 'perdão'],
  },
  {
    strong: 'G932',
    word: 'βασιλεία',
    transliteration: 'Basileia',
    meaning:
      'Reino, domínio real e soberania ativa de Deus inaugurada na vinda de Jesus e consumada na eternidade.',
    language: 'Greek',
    keywords: ['reino', 'céus', 'trono', 'rei', 'governar', 'autoridade'],
  },
  {
    strong: 'G1680',
    word: 'ἐλπίς',
    transliteration: 'Elpis',
    meaning:
      'Esperança segura e viva. Não é incerteza humana, mas expectativa firme e jubilosa alicerçada na ressurreição de Cristo.',
    language: 'Greek',
    keywords: ['esperança', 'esperar', 'promessa', 'paciência', 'perseverança', 'consolação'],
  },
  {
    strong: 'G1411',
    word: 'δύναμις',
    transliteration: 'Dynamis',
    meaning:
      'Poder miraculoso, força eficaz e capacidade espiritual operada pelo Espírito Santo para testemunho e transformação.',
    language: 'Greek',
    keywords: ['poder', 'força', 'virtude', 'sinais', 'maravilhas', 'obras'],
  },
];

// Destaques exegéticos dedicados para versículos clássicos muito consultados
const VERSE_SPECIFIC_STRONG_CODES: Record<string, string[]> = {
  'gênesis_1_1': ['H1254', 'H430', 'H1697', 'H7307'],
  'salmos_23_1': ['H3068', 'H7462', 'H2637', 'H7965'],
  'salmos_23_2': ['H7462', 'H7965', 'H5315'],
  'salmos_23_3': ['H5315', 'H6666', 'H1870', 'H3519'],
  'salmos_23_4': ['H3068', 'H7462', 'H7965', 'H2617'],
  'salmos_23_6': ['H2617', 'H3068', 'H7965'],
  'joão_1_1': ['G3056', 'G2316', 'G2222', 'G1391'],
  'joão_3_16': ['G26', 'G2316', 'G4102', 'G2222', 'G4991'],
  'romanos_8_28': ['G2316', 'G26', 'G1391', 'G1680'],
  'efésios_2_8': ['G5485', 'G4102', 'G4991', 'G2316'],
};

export function initAndSeedLexicon(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS lexicon_entries (
      strong TEXT PRIMARY KEY,
      word TEXT NOT NULL,
      transliteration TEXT NOT NULL,
      meaning TEXT NOT NULL,
      language TEXT NOT NULL,
      keywords_json TEXT NOT NULL
    );
  `);

  const upsertStmt = db.prepare(`
    INSERT INTO lexicon_entries (strong, word, transliteration, meaning, language, keywords_json)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(strong) DO UPDATE SET
      word = excluded.word,
      transliteration = excluded.transliteration,
      meaning = excluded.meaning,
      language = excluded.language,
      keywords_json = excluded.keywords_json
  `);

  const seedTx = db.transaction(() => {
    for (const entry of INITIAL_LEXICON_ENTRIES) {
      upsertStmt.run(
        entry.strong,
        entry.word,
        entry.transliteration,
        entry.meaning,
        entry.language,
        JSON.stringify(entry.keywords)
      );
    }
  });

  seedTx();
}

function getBookLanguage(bookName: string): 'Hebrew' | 'Greek' {
  const norm = bookName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  const found = BIBLE_BOOKS.find((b) => {
    const bNorm = b.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
    return bNorm === norm;
  });

  if (found && found.testament === 'Novo Testamento') {
    return 'Greek';
  }
  return 'Hebrew';
}

export function getLexiconForVerse(book: string, chapter: number, verse: number): LexiconEntry[] {
  const language = getBookLanguage(book);
  const key = `${book.toLowerCase().trim()}_${chapter}_${verse}`;

  // Buscar todos os verbetes do idioma correspondente no SQLite
  const rows = db
    .prepare('SELECT strong, word, transliteration, meaning, language, keywords_json FROM lexicon_entries WHERE language = ?')
    .all(language) as {
    strong: string;
    word: string;
    transliteration: string;
    meaning: string;
    language: 'Hebrew' | 'Greek';
    keywords_json: string;
  }[];

  const byStrong = new Map<string, LexiconEntry & { keywords: string[] }>();
  for (const r of rows) {
    let kw: string[] = [];
    try {
      kw = JSON.parse(r.keywords_json);
    } catch {}
    byStrong.set(r.strong, {
      strong: r.strong,
      word: r.word,
      transliteration: r.transliteration,
      meaning: r.meaning,
      language: r.language,
      keywords: kw,
    });
  }

  const selected: LexiconEntry[] = [];
  const addedCodes = new Set<string>();

  const addByCode = (code: string) => {
    const item = byStrong.get(code);
    if (item && !addedCodes.has(code)) {
      addedCodes.add(code);
      selected.push({
        strong: item.strong,
        word: item.word,
        transliteration: item.transliteration,
        meaning: item.meaning,
        language: item.language,
      });
    }
  };

  // 1. Verificar se há curadoria específica para este versículo
  const curatedCodes = VERSE_SPECIFIC_STRONG_CODES[key];
  if (curatedCodes) {
    for (const c of curatedCodes) {
      addByCode(c);
    }
  }

  // 2. Hidratar dinamicamente analisando o texto do versículo em português no banco
  const verseRow = db
    .prepare(
      'SELECT text FROM bible_verses WHERE LOWER(book) = LOWER(?) AND chapter = ? AND verse = ? LIMIT 1'
    )
    .get(book.trim(), chapter, verse) as { text: string } | undefined;

  const verseTextLower = (verseRow?.text || '').toLowerCase();

  if (verseTextLower) {
    for (const item of byStrong.values()) {
      if (selected.length >= 5) break;
      const matchesKeyword = item.keywords.some((kw) => verseTextLower.includes(kw.toLowerCase()));
      if (matchesKeyword) {
        addByCode(item.strong);
      }
    }
  }

  // 3. Fallback inteligente determinístico se o versículo tiver menos de 3 termos mapeados
  if (selected.length < 3) {
    const allItems = Array.from(byStrong.values());
    if (allItems.length > 0) {
      // Semente determinística baseada no livro, capítulo e versículo
      const seedBase = (book.length * 17 + chapter * 31 + verse * 13) % allItems.length;
      for (let i = 0; i < allItems.length && selected.length < 4; i++) {
        const candidate = allItems[(seedBase + i * 3) % allItems.length];
        addByCode(candidate.strong);
      }
    }
  }

  return selected;
}

