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

const exodoExpositions: ExpositionSeed[] = [
  // Êxodo 19
  {
    book: 'Êxodo',
    chapter: 19,
    section_order: 1,
    section_title: 'A Chegada ao Sinai: A Proposta da Aliança e a Teofania no Monte',
    verse_range: '1-25',
    biblical_text: 'Israel acampa diante do monte Sinai. O Senhor propõe a aliança para tornar o povo Seu tesouro peculiar e reino de sacerdotes. O monte fumega e treme sob trovões e relâmpagos.',
    exposition: 'Deus estabelece as bases relacionais antes de entregar os mandamentos. A manifestação majestosa no monte Sinai sublinha a transcendência e a santidade inegociável do Criador, exigindo consagração e reverência do povo recém-liberto.',
    life_application: 'A santidade de Deus requer um coração consagrado e reverente. Aproxime-se do Senhor reconhecendo a Sua soberania e o privilégio de pertencer ao Seu Reino.'
  },

  // Êxodo 20
  {
    book: 'Êxodo',
    chapter: 20,
    section_order: 1,
    section_title: 'Os Dez Mandamentos e a Reverência diante da Santidade Divina',
    verse_range: '1-26',
    biblical_text: 'Deus pronuncia os Dez Mandamentos a partir da libertação do Egito, ordenando exclusividade na adoração, honra ao Seu nome, o descanso do sábado, o respeito aos pais e a integridade nas relações humanas.',
    exposition: 'A lei moral fundamenta-se na graça da libertação prévia. As tábuas equilibram o amor vertical e exclusivo a Deus com o compromisso horizontal de preservação da dignidade, da justiça e da convivência comunitária.',
    life_application: 'A obediência aos princípios divinos não é um meio para comprar o favor de Deus, mas a resposta de gratidão e integridade de quem já foi alcançado pela Sua graça.'
  },

  // Êxodo 21 a 24
  // Capítulo 21
  {
    book: 'Êxodo',
    chapter: 21,
    section_order: 1,
    section_title: 'O Livro da Aliança: Princípios de Justiça Social e Proteção aos Vulneráveis',
    verse_range: '1-36',
    biblical_text: 'Prescrições detalhadas regulam a liberdade de servos, a dignidade física, a reparação de danos patrimoniais, a proteção a viúvas, órfãos e estrangeiros, além do ciclo das festas sagradas.',
    exposition: 'A fé bíblica não tolera espiritualidade desvinculada do cuidado social. O Livro da Aliança limita a brutalidade comum da época e institui uma ética comunitária centrada na proteção e amparo aos desamparados.',
    life_application: 'A verdadeira adoração reflecte-se na forma como tratamos os mais frágeis da sociedade. Seja um agente prático de equidade, reparação e justiça.'
  },
  // Capítulo 22
  {
    book: 'Êxodo',
    chapter: 22,
    section_order: 1,
    section_title: 'O Livro da Aliança: Princípios de Justiça Social e Proteção aos Vulneráveis',
    verse_range: '1-31',
    biblical_text: 'Prescrições detalhadas regulam a liberdade de servos, a dignidade física, a reparação de danos patrimoniais, a proteção a viúvas, órfãos e estrangeiros, além do ciclo das festas sagradas.',
    exposition: 'A fé bíblica não tolera espiritualidade desvinculada do cuidado social. O Livro da Aliança limita a brutalidade comum da época e institui uma ética comunitária centrada na proteção e amparo aos desamparados.',
    life_application: 'A verdadeira adoração reflecte-se na forma como tratamos os mais frágeis da sociedade. Seja um agente prático de equidade, reparação e justiça.'
  },
  // Capítulo 23
  {
    book: 'Êxodo',
    chapter: 23,
    section_order: 1,
    section_title: 'O Livro da Aliança: Princípios de Justiça Social e Proteção aos Vulneráveis',
    verse_range: '1-33',
    biblical_text: 'Prescrições detalhadas regulam a liberdade de servos, a dignidade física, a reparação de danos patrimoniais, a proteção a viúvas, órfãos e estrangeiros, além do ciclo das festas sagradas.',
    exposition: 'A fé bíblica não tolera espiritualidade desvinculada do cuidado social. O Livro da Aliança limita a brutalidade comum da época e institui uma ética comunitária centrada na proteção e amparo aos desamparados.',
    life_application: 'A verdadeira adoração reflecte-se na forma como tratamos os mais frágeis da sociedade. Seja um agente prático de equidade, reparação e justiça.'
  },
  // Capítulo 24
  {
    book: 'Êxodo',
    chapter: 24,
    section_order: 1,
    section_title: 'A Ratificação da Aliança com Sangue e a Glória sobre a Montanha',
    verse_range: '1-18',
    biblical_text: 'Moisés asperge o sangue da aliança sobre o povo, os líderes sobem e contemplam a glória sob um pavimento de safira, e Moisés adentra a nuvem no monte por quarenta dias.',
    exposition: 'A aliança é selada solenemente com sangue sacrificial, prenunciando a Nova Aliança em Cristo. O banquete na presença divina demonstra que o propósito da aliança é a comunhão viva e íntima com o Senhor.',
    life_application: 'A comunhão com Deus fundamenta-se no sacrifício reconciliador. Desfrute da presença do Criador com inteireza de coração e compromisso renovado.'
  },

  // Êxodo 25 a 31
  // Capítulos 25-27: Seção 1
  {
    book: 'Êxodo',
    chapter: 25,
    section_order: 1,
    section_title: 'O Projeto do Tabernáculo: O Santuário da Habitação Divina',
    verse_range: '1-40',
    biblical_text: 'Instruções divinas sobre as ofertas voluntárias, a Arca da Aliança com o propiciatório, a mesa dos pães, o candelabro de ouro, as cortinas e o altar de bronze.',
    exposition: 'Deus expressa o Seu desejo soberano de habitar no meio do Seu povo. Cada elemento da mobília sagrada revela a ordem, a beleza, a mediação e a antecipação profética da Pessoa e obra de Jesus Cristo.',
    life_application: 'Consagre o seu melhor e os seus recursos materiais para a edificação da comunidade de fé. Deus tem prazer em fazer morada na vida de quem Lhe abre espaço.'
  },
  {
    book: 'Êxodo',
    chapter: 26,
    section_order: 1,
    section_title: 'O Projeto do Tabernáculo: O Santuário da Habitação Divina',
    verse_range: '1-37',
    biblical_text: 'Instruções divinas sobre as ofertas voluntárias, a Arca da Aliança com o propiciatório, a mesa dos pães, o candelabro de ouro, as cortinas e o altar de bronze.',
    exposition: 'Deus expressa o Seu desejo soberano de habitar no meio do Seu povo. Cada elemento da mobília sagrada revela a ordem, a beleza, a mediação e a antecipação profética da Pessoa e obra de Jesus Cristo.',
    life_application: 'Consagre o seu melhor e os seus recursos materiais para a edificação da comunidade de fé. Deus tem prazer em fazer morada na vida de quem Lhe abre espaço.'
  },
  {
    book: 'Êxodo',
    chapter: 27,
    section_order: 1,
    section_title: 'O Projeto do Tabernáculo: O Santuário da Habitação Divina',
    verse_range: '1-21',
    biblical_text: 'Instruções divinas sobre as ofertas voluntárias, a Arca da Aliança com o propiciatório, a mesa dos pães, o candelabro de ouro, as cortinas e o altar de bronze.',
    exposition: 'Deus expressa o Seu desejo soberano de habitar no meio do Seu povo. Cada elemento da mobília sagrada revela a ordem, a beleza, a mediação e a antecipação profética da Pessoa e obra de Jesus Cristo.',
    life_application: 'Consagre o seu melhor e os seus recursos materiais para a edificação da comunidade de fé. Deus tem prazer em fazer morada na vida de quem Lhe abre espaço.'
  },
  // Capítulos 28-31: Seção 1 (Sacerdócio e Artesãos)
  {
    book: 'Êxodo',
    chapter: 28,
    section_order: 1,
    section_title: 'O Sacerdócio Aarónico e os Artesãos Cheios do Espírito',
    verse_range: '1-43',
    biblical_text: 'Instruções sobre as vestes sacerdotais sagradas, a consagração dos sacerdotes e a capacitação espiritual dos artífices Bezalel e Aoliabe com sabedoria e habilidade artística.',
    exposition: 'O culto sagrado exige mediação consagrada e serviço excelente. A capacitação de Bezalel pelo Espírito Santo mostra que as habilidades manuais, a técnica e a arte são dons espirituais legítimos voltados para a honra de Deus.',
    life_application: 'Todo trabalho feito com integridade, técnica e devoção é serviço sagrado. Coloque a sua profissão e os seus talentos à disposição da obra do Senhor.'
  },
  {
    book: 'Êxodo',
    chapter: 29,
    section_order: 1,
    section_title: 'O Sacerdócio Aarónico e os Artesãos Cheios do Espírito',
    verse_range: '1-46',
    biblical_text: 'Instruções sobre as vestes sacerdotais sagradas, a consagração dos sacerdotes e a capacitação espiritual dos artífices Bezalel e Aoliabe com sabedoria e habilidade artística.',
    exposition: 'O culto sagrado exige mediação consagrada e serviço excelente. A capacitação de Bezalel pelo Espírito Santo mostra que as habilidades manuais, a técnica e a arte são dons espirituais legítimos voltados para a honra de Deus.',
    life_application: 'Todo trabalho feito com integridade, técnica e devoção é serviço sagrado. Coloque a sua profissão e os seus talentos à disposição da obra do Senhor.'
  },
  {
    book: 'Êxodo',
    chapter: 30,
    section_order: 1,
    section_title: 'O Sacerdócio Aarónico e os Artesãos Cheios do Espírito',
    verse_range: '1-38',
    biblical_text: 'Instruções sobre as vestes sacerdotais sagradas, a consagração dos sacerdotes e a capacitação espiritual dos artífices Bezalel e Aoliabe com sabedoria e habilidade artística.',
    exposition: 'O culto sagrado exige mediação consagrada e serviço excelente. A capacitação de Bezalel pelo Espírito Santo mostra que as habilidades manuais, a técnica e a arte são dons espirituais legítimos voltados para a honra de Deus.',
    life_application: 'Todo trabalho feito com integridade, técnica e devoção é serviço sagrado. Coloque a sua profissão e os seus talentos à disposição da obra do Senhor.'
  },
  {
    book: 'Êxodo',
    chapter: 31,
    section_order: 1,
    section_title: 'O Sacerdócio Aarónico e os Artesãos Cheios do Espírito',
    verse_range: '1-18',
    biblical_text: 'Instruções sobre as vestes sacerdotais sagradas, a consagração dos sacerdotes e a capacitação espiritual dos artífices Bezalel e Aoliabe com sabedoria e habilidade artística.',
    exposition: 'O culto sagrado exige mediação consagrada e serviço excelente. A capacitação de Bezalel pelo Espírito Santo mostra que as habilidades manuais, a técnica e a arte são dons espirituais legítimos voltados para a honra de Deus.',
    life_application: 'Todo trabalho feito com integridade, técnica e devoção é serviço sagrado. Coloque a sua profissão e os seus talentos à disposição da obra do Senhor.'
  },

  // Êxodo 32
  {
    book: 'Êxodo',
    chapter: 32,
    section_order: 1,
    section_title: 'O Bezerro de Ouro e a Intercessão Fiel de Moisés',
    verse_range: '1-35',
    biblical_text: 'Diante da demora de Moisés no monte, o povo fabrica e adora um bezerro de ouro. Moisés desce, quebra as tábuas da lei e intercede perante Deus suplicando perdão pelo povo rebelde.',
    exposition: 'A ansiedade e a impaciência geram idolatria imediata. Moisés destaca-se como intercessor sacrificial modelo, recusando a oferta de se tornar pai de uma nova nação e pedindo perdão para a comunidade pecadora.',
    life_application: 'A idolatria nasce da pressa em substituir as promessas de Deus por soluções visíveis imediatas. Mantenha-se vigilante e exerça amor intercessor por aqueles que caem.'
  },

  // Êxodo 33
  {
    book: 'Êxodo',
    chapter: 33,
    section_order: 1,
    section_title: 'A Tenda da Congregação e o Clamor pela Presença: Mostra-me a Tua Glória',
    verse_range: '1-23',
    biblical_text: 'Moisés busca ao Senhor na Tenda da Congregação face a face e declara: \'Se a tua presença não for connosco, não nos faças subir daqui\'. Deus o abriga na fenda da rocha e faz passar a Sua bondade.',
    exposition: 'Moisés recusa avançar para a terra prometida acompanhado apenas por um anjo, afirmando que a única coisa que distingue o povo de Deus é a Sua própria presença pessoal. A verdadeira glória divina revela-se na Sua bondade e graça soberana.',
    life_application: 'Nenhum sucesso exterior ou conquista material substitui a presença íntima de Deus. Não dê nenhum passo decisivo sem a confirmação e a companhia do Senhor.'
  },

  // Êxodo 34
  {
    book: 'Êxodo',
    chapter: 34,
    section_order: 1,
    section_title: 'A Renovação da Aliança e o Rosto Resplandecente de Moisés',
    verse_range: '1-35',
    biblical_text: 'Novas tábuas de pedra são lavradas. O Senhor proclama o Seu nome compassivo e misericordioso. A aliança é restabelecida e o rosto de Moisés resplandece ao descer da presença divina.',
    exposition: 'Deus renova o pacto que havia sido quebrado, manifestando Sua paciência e misericórdia abundantes. O contacto prolongado com a glória transforma até mesmo a aparência exterior do servo de Deus.',
    life_application: 'A misericórdia do Senhor abre caminhos para recomeços mesmo após falhas graves. A comunhão diária com a Palavra transforma o nosso caráter e reflecte a luz de Cristo.'
  },

  // Êxodo 35 a 40
  // Capítulos 35-39: Seção 1
  {
    book: 'Êxodo',
    chapter: 35,
    section_order: 1,
    section_title: 'A Construção Diligente e a Generosidade do Povo',
    verse_range: '1-35',
    biblical_text: 'O povo contribui com tamanha abundância voluntária que as ofertas precisam ser contidas. Bezalel, Aoliabe e todos os artífices executam a obra do Tabernáculo exactamente como o Senhor ordenara.',
    exposition: 'A prontidão e o excesso de generosidade espontânea do povo contrastam positivamente com o erro anterior do bezerro. A construção segue à risca o padrão celestial revelado no monte, evidenciando a beleza da obediência colectiva.',
    life_application: 'Sirva e contribua com voluntariedade e alegria. Quando o povo de Deus se une em dedicação e excelência, os propósitos divinos concretizam-se com plenitude.'
  },
  {
    book: 'Êxodo',
    chapter: 36,
    section_order: 1,
    section_title: 'A Construção Diligente e a Generosidade do Povo',
    verse_range: '1-38',
    biblical_text: 'O povo contribui com tamanha abundância voluntária que as ofertas precisam ser contidas. Bezalel, Aoliabe e todos os artífices executam a obra do Tabernáculo exactamente como o Senhor ordenara.',
    exposition: 'A prontidão e o excesso de generosidade espontânea do povo contrastam positivamente com o erro anterior do bezerro. A construção segue à risca o padrão celestial revelado no monte, evidenciando a beleza da obediência colectiva.',
    life_application: 'Sirva e contribua com voluntariedade e alegria. Quando o povo de Deus se une em dedicação e excelência, os propósitos divinos concretizam-se com plenitude.'
  },
  {
    book: 'Êxodo',
    chapter: 37,
    section_order: 1,
    section_title: 'A Construção Diligente e a Generosidade do Povo',
    verse_range: '1-29',
    biblical_text: 'O povo contribui com tamanha abundância voluntária que as ofertas precisam ser contidas. Bezalel, Aoliabe e todos os artífices executam a obra do Tabernáculo exactamente como o Senhor ordenara.',
    exposition: 'A prontidão e o excesso de generosidade espontânea do povo contrastam positivamente com o erro anterior do bezerro. A construção segue à risca o padrão celestial revelado no monte, evidenciando a beleza da obediência colectiva.',
    life_application: 'Sirva e contribua com voluntariedade e alegria. Quando o povo de Deus se une em dedicação e excelência, os propósitos divinos concretizam-se com plenitude.'
  },
  {
    book: 'Êxodo',
    chapter: 38,
    section_order: 1,
    section_title: 'A Construção Diligente e a Generosidade do Povo',
    verse_range: '1-31',
    biblical_text: 'O povo contribui com tamanha abundância voluntária que as ofertas precisam ser contidas. Bezalel, Aoliabe e todos os artífices executam a obra do Tabernáculo exactamente como o Senhor ordenara.',
    exposition: 'A prontidão e o excesso de generosidade espontânea do povo contrastam positivamente com o erro anterior do bezerro. A construção segue à risca o padrão celestial revelado no monte, evidenciando a beleza da obediência colectiva.',
    life_application: 'Sirva e contribua com voluntariedade e alegria. Quando o povo de Deus se une em dedicação e excelência, os propósitos divinos concretizam-se com plenitude.'
  },
  {
    book: 'Êxodo',
    chapter: 39,
    section_order: 1,
    section_title: 'A Construção Diligente e a Generosidade do Povo',
    verse_range: '1-43',
    biblical_text: 'O povo contribui com tamanha abundância voluntária que as ofertas precisam ser contidas. Bezalel, Aoliabe e todos os artífices executam a obra do Tabernáculo exactamente como o Senhor ordenara.',
    exposition: 'A prontidão e o excesso de generosidade espontânea do povo contrastam positivamente com o erro anterior do bezerro. A construção segue à risca o padrão celestial revelado no monte, evidenciando a beleza da obediência colectiva.',
    life_application: 'Sirva e contribua com voluntariedade e alegria. Quando o povo de Deus se une em dedicação e excelência, os propósitos divinos concretizam-se com plenitude.'
  },
  // Capítulo 40: Seção 1
  {
    book: 'Êxodo',
    chapter: 40,
    section_order: 1,
    section_title: 'A Ereção do Tabernáculo e a Nuvem da Glória que Enche a Casa',
    verse_range: '1-38',
    biblical_text: 'No primeiro dia do primeiro mês, o Tabernáculo é levantado e ungido. A nuvem cobre a Tenda da Congregação e a glória do Senhor enche o santuário, guiando Israel em todas as suas jornadas.',
    exposition: 'O livro de Êxodo termina com o clímax da redenção: o Deus soberano que libertou os escravos do Egito habita agora no meio do Seu povo redimido. A glória que descia no Sinai agora reside na tenda móvel, guiando cada passo rumo à promessa.',
    life_application: 'O alvo supremo de Deus para a nossa vida é fazer morada permanente em nós. Deixe-se conduzir pela presença do Espírito Santo em todas as etapas da sua caminhada.'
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

insertMany(exodoExpositions);

const totalExodo = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Êxodo') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Êxodo') as { chapter: number }[];

console.log('\n🎉 Seed de Êxodo 19 a 40 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Êxodo: ${totalExodo.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
