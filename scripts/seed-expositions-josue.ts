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

// Josué possui 24 capítulos
// Mapeamento canônico dos 8 blocos de Josué
const josueExpositions: ExpositionSeed[] = [
  // --- Bloco 1: Josué 1 a 2 ---
  // "O Chamado à Coragem e o Resgate da Fé em Jericó"
  {
    book: 'Josué',
    chapter: 1,
    section_order: 1,
    section_title: 'O Chamado à Coragem e o Resgate da Fé em Jericó',
    verse_range: '1-18',
    biblical_text: 'O Senhor ordena a Josué que lidere o povo após a morte de Moisés, prometendo que nenhum inimigo subsistirá perante ele e exigindo fidelidade contínua à Lei. Em Jericó, Raabe acolhe os espias hebreus sob o sinal do cordão escarlate.',
    exposition: 'A transição de liderança exige firmeza interior alicerçada nas promessas divinas. A acolhida concedida por Raabe demonstra que a graça redentora alcança até mesmo estrangeiros de passado marginalizado que reconhecem o Deus de Israel como Senhor supremo.',
    life_application: 'Não tema os desafios que superam as suas forças humanas. Medite na Palavra do Senhor continuamente e confie que a graça de Deus restaura e acolhe todo aquele que crê com sinceridade.'
  },
  {
    book: 'Josué',
    chapter: 2,
    section_order: 1,
    section_title: 'O Chamado à Coragem e o Resgate da Fé em Jericó',
    verse_range: '1-24',
    biblical_text: 'O Senhor ordena a Josué que lidere o povo após a morte de Moisés, prometendo que nenhum inimigo subsistirá perante ele e exigindo fidelidade contínua à Lei. Em Jericó, Raabe acolhe os espias hebreus sob o sinal do cordão escarlate.',
    exposition: 'A transição de liderança exige firmeza interior alicerçada nas promessas divinas. A acolhida concedida por Raabe demonstra que a graça redentora alcança até mesmo estrangeiros de passado marginalizado que reconhecem o Deus de Israel como Senhor supremo.',
    life_application: 'Não tema os desafios que superam as suas forças humanas. Medite na Palavra do Senhor continuamente e confie que a graça de Deus restaura e acolhe todo aquele que crê com sinceridade.'
  },

  // --- Bloco 2: Josué 3 a 5 ---
  // "A Travessia do Jordão, os Memoriais de Pedra e o Príncipe dos Exércitos"
  {
    book: 'Josué',
    chapter: 3,
    section_order: 1,
    section_title: 'A Travessia do Jordão, os Memoriais de Pedra e o Príncipe dos Exércitos',
    verse_range: '1-17',
    biblical_text: 'O rio Jordão se detém na enchente quando os sacerdotes pisam suas águas; doze pedras são erguidas como memorial em Gilgal; a nova geração é circuncidada, a Páscoa é celebrada e o Príncipe do Exército do Senhor aparece com a espada desembainhada.',
    exposition: 'A entrada em Canaã inicia-se com um ato sobrenatural de poder e renovação espiritual. Antes de qualquer combate militar exterior, o povo precisa de circuncisão interior e subordinação total ao verdadeiro comandante da batalha: o próprio Senhor.',
    life_application: 'Vitórias espirituais precedem as conquistas terrenas. Consagre seu coração, lembre-se dos livramentos passados e reconheça que a direção de cada batalha pertence a Deus.'
  },
  {
    book: 'Josué',
    chapter: 4,
    section_order: 1,
    section_title: 'A Travessia do Jordão, os Memoriais de Pedra e o Príncipe dos Exércitos',
    verse_range: '1-24',
    biblical_text: 'O rio Jordão se detém na enchente quando os sacerdotes pisam suas águas; doze pedras são erguidas como memorial em Gilgal; a nova geração é circuncidada, a Páscoa é celebrada e o Príncipe do Exército do Senhor aparece com a espada desembainhada.',
    exposition: 'A entrada em Canaã inicia-se com um ato sobrenatural de poder e renovação espiritual. Antes de qualquer combate militar exterior, o povo precisa de circuncisão interior e subordinação total ao verdadeiro comandante da batalha: o próprio Senhor.',
    life_application: 'Vitórias espirituais precedem as conquistas terrenas. Consagre seu coração, lembre-se dos livramentos passados e reconheça que a direção de cada batalha pertence a Deus.'
  },
  {
    book: 'Josué',
    chapter: 5,
    section_order: 1,
    section_title: 'A Travessia do Jordão, os Memoriais de Pedra e o Príncipe dos Exércitos',
    verse_range: '1-15',
    biblical_text: 'O rio Jordão se detém na enchente quando os sacerdotes pisam suas águas; doze pedras são erguidas como memorial em Gilgal; a nova geração é circuncidada, a Páscoa é celebrada e o Príncipe do Exército do Senhor aparece com a espada desembainhada.',
    exposition: 'A entrada em Canaã inicia-se com um ato sobrenatural de poder e renovação espiritual. Antes de qualquer combate militar exterior, o povo precisa de circuncisão interior e subordinação total ao verdadeiro comandante da batalha: o próprio Senhor.',
    life_application: 'Vitórias espirituais precedem as conquistas terrenas. Consagre seu coração, lembre-se dos livramentos passados e reconheça que a direção de cada batalha pertence a Deus.'
  },

  // --- Bloco 3: Josué 6 a 8 ---
  // "A Queda de Jericó, a Queda em Ai por Acã e a Renovação no Monte Ebal"
  {
    book: 'Josué',
    chapter: 6,
    section_order: 1,
    section_title: 'A Queda de Jericó, a Queda em Ai por Acã e a Renovação no Monte Ebal',
    verse_range: '1-27',
    biblical_text: 'As muralhas de Jericó caem após marchas e toques de trombeta; Israel sofre derrota em Ai devido ao anátema retido por Acã; o pecado é purificado, Ai é conquistada e Josué escreve e lê a Lei perante todo o povo nos montes Ebal e Gerizim.',
    exposition: 'A estratégia de Deus para Jericó desafia a lógica militar, demonstrando que a vitória decorre da obediência. O pecado secreto de Acã afeta a saúde de toda a comunidade, ensinando que a santidade coletiva é indispensável para a preservação espiritual.',
    life_application: 'Pecados ocultos e cobiças não confessadas paralisam o crescimento e prejudicam aqueles ao nosso redor. Pratique a confissão sincera, purifique seus caminhos e renove o compromisso com a verdade.'
  },
  {
    book: 'Josué',
    chapter: 7,
    section_order: 1,
    section_title: 'A Queda de Jericó, a Queda em Ai por Acã e a Renovação no Monte Ebal',
    verse_range: '1-26',
    biblical_text: 'As muralhas de Jericó caem após marchas e toques de trombeta; Israel sofre derrota em Ai devido ao anátema retido por Acã; o pecado é purificado, Ai é conquistada e Josué escreve e lê a Lei perante todo o povo nos montes Ebal e Gerizim.',
    exposition: 'A estratégia de Deus para Jericó desafia a lógica militar, demonstrando que a vitória decorre da obediência. O pecado secreto de Acã afeta a saúde de toda a comunidade, ensinando que a santidade coletiva é indispensável para a preservação espiritual.',
    life_application: 'Pecados ocultos e cobiças não confessadas paralisam o crescimento e prejudicam aqueles ao nosso redor. Pratique a confissão sincera, purifique seus caminhos e renove o compromisso com a verdade.'
  },
  {
    book: 'Josué',
    chapter: 8,
    section_order: 1,
    section_title: 'A Queda de Jericó, a Queda em Ai por Acã e a Renovação no Monte Ebal',
    verse_range: '1-35',
    biblical_text: 'As muralhas de Jericó caem após marchas e toques de trombeta; Israel sofre derrota em Ai devido ao anátema retido por Acã; o pecado é purificado, Ai é conquistada e Josué escreve e lê a Lei perante todo o povo nos montes Ebal e Gerizim.',
    exposition: 'A estratégia de Deus para Jericó desafia a lógica militar, demonstrando que a vitória decorre da obediência. O pecado secreto de Acã afeta a saúde de toda a comunidade, ensinando que a santidade coletiva é indispensável para a preservação espiritual.',
    life_application: 'Pecados ocultos e cobiças não confessadas paralisam o crescimento e prejudicam aqueles ao nosso redor. Pratique a confissão sincera, purifique seus caminhos e renove o compromisso com a verdade.'
  },

  // --- Bloco 4: Josué 9 a 10 ---
  // "A Astúcia Gibeonita e o Sol Parado sobre Gibeão"
  {
    book: 'Josué',
    chapter: 9,
    section_order: 1,
    section_title: 'A Astúcia Gibeonita e o Sol Parado sobre Gibeão',
    verse_range: '1-27',
    biblical_text: 'Os príncipes de Israel fazem aliança com os gibeonitas sem consultar a voz de Deus; em resposta ao socorro aos novos aliados, o Senhor lança saraiva sobre os reis amorreus e o sol detém o seu curso a pedido de Josué.',
    exposition: 'O perigo de confiar na aparência física e deixar de consultar o Senhor gera acordos imprevistos, embora a integridade da palavra empenhada seja mantida. A oração audaciosa de Josué para que o sol parasse evidencia o poder soberano do Criador em favor dos Seus propósitos.',
    life_application: 'Consulte a orientação divina antes de firmar compromissos e assinar alianças. Tenha ousadia na oração, pois o Senhor move as circunstâncias para cumprir a Sua justiça.'
  },
  {
    book: 'Josué',
    chapter: 10,
    section_order: 1,
    section_title: 'A Astúcia Gibeonita e o Sol Parado sobre Gibeão',
    verse_range: '1-43',
    biblical_text: 'Os príncipes de Israel fazem aliança com os gibeonitas sem consultar a voz de Deus; em resposta ao socorro aos novos aliados, o Senhor lança saraiva sobre os reis amorreus e o sol detém o seu curso a pedido de Josué.',
    exposition: 'O perigo de confiar na aparência física e deixar de consultar o Senhor gera acordos imprevistos, embora a integridade da palavra empenhada seja mantida. A oração audaciosa de Josué para que o sol parasse evidencia o poder soberano do Criador em favor dos Seus propósitos.',
    life_application: 'Consulte a orientação divina antes de firmar compromissos e assinar alianças. Tenha ousadia na oração, pois o Senhor move as circunstâncias para cumprir a Sua justiça.'
  },

  // --- Bloco 5: Josué 11 a 12 ---
  // "A Vitória no Norte e o Catálogo dos Reis Derrotados"
  {
    book: 'Josué',
    chapter: 11,
    section_order: 1,
    section_title: 'A Vitória no Norte e o Catálogo dos Reis Derrotados',
    verse_range: '1-23',
    biblical_text: 'A grande confederação dos reis do norte é vencida junto às águas de Merom; o autor sagrado registra a lista de trinta e um reis cananeus desapossados pelos exércitos de Israel.',
    exposition: 'O avanço da conquista demonstra a fidelidade cabal de Deus à aliança celebrada com os patriarcas. O catálogo detalhado dos reis derrotados serve como documento histórico irrefutável de cumprimento das promessas divinas.',
    life_application: 'Deus não deixa cair por terra nenhuma de Suas promessas. Mantenha um registro de gratidão das vitórias e intervenções que o Senhor operou na sua história.'
  },
  {
    book: 'Josué',
    chapter: 12,
    section_order: 1,
    section_title: 'A Vitória no Norte e o Catálogo dos Reis Derrotados',
    verse_range: '1-24',
    biblical_text: 'A grande confederação dos reis do norte é vencida junto às águas de Merom; o autor sagrado registra a lista de trinta e um reis cananeus desapossados pelos exércitos de Israel.',
    exposition: 'O avanço da conquista demonstra a fidelidade cabal de Deus à aliança celebrada com os patriarcas. O catálogo detalhado dos reis derrotados serve como documento histórico irrefutável de cumprimento das promessas divinas.',
    life_application: 'Deus não deixa cair por terra nenhuma de Suas promessas. Mantenha um registro de gratidão das vitórias e intervenções que o Senhor operou na sua história.'
  },

  // --- Bloco 6: Josué 13 a 19 ---
  // "A Partilha das Terras e o Legado Fiel de Calebe"
  {
    book: 'Josué',
    chapter: 13,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-33',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 14,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-15',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 15,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-63',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 16,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-10',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 17,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-18',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 18,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-28',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },
  {
    book: 'Josué',
    chapter: 19,
    section_order: 1,
    section_title: 'A Partilha das Terras e o Legado Fiel de Calebe',
    verse_range: '1-51',
    biblical_text: 'A terra restante é dividida por sortes entre as tribos; aos 85 anos, Calebe reivindica e conquista o monte Quiriat-Arba enfrentando os gigantes anaquins; Josué recebe Timnate-Sera como porção pessoal.',
    exposition: 'A distribuição do território por sortes sublinha que a herança de cada tribo é dádiva soberana do Senhor. O exemplo de Calebe revela que o vigor espiritual e a coragem da fé independem da idade avançada quando o coração confia nas promessas.',
    life_application: 'Não permita que a passagem dos anos apague o zelo e a ousadia da sua fé. Persevere focado nos alvos que Deus colocou diante de você, conquistando com dignidade cada etapa.'
  },

  // --- Bloco 7: Josué 20 a 22 ---
  // "Cidades de Refúgio, Herança Levítica e o Altar do Testemunho"
  {
    book: 'Josué',
    chapter: 20,
    section_order: 1,
    section_title: 'Cidades de Refúgio, Herança Levítica e o Altar do Testemunho',
    verse_range: '1-9',
    biblical_text: 'São consagradas seis cidades de refúgio para o homicida involuntário; quarenta e oito cidades são dadas aos levitas dispersos pela nação; as tribos do oriente erguem o altar \'Ede\' junto ao Jordão como memorial de unidade fraterna.',
    exposition: 'A distribuição dos levitas assegura a instrução espiritual em todos os cantos do território. O desentendimento inicial sobre o altar oriental é resolvido com diálogo pastoral sóbrio, evitando uma guerra fratricida e preservando a unidade nacional.',
    life_application: 'Busque o diálogo e a clareza antes de precipitar julgamentos sobre as intenções de irmãos. Cultive a moderação e proteja a paz dentro da comunidade da fé.'
  },
  {
    book: 'Josué',
    chapter: 21,
    section_order: 1,
    section_title: 'Cidades de Refúgio, Herança Levítica e o Altar do Testemunho',
    verse_range: '1-45',
    biblical_text: 'São consagradas seis cidades de refúgio para o homicida involuntário; quarenta e oito cidades são dadas aos levitas dispersos pela nação; as tribos do oriente erguem o altar \'Ede\' junto ao Jordão como memorial de unidade fraterna.',
    exposition: 'A distribuição dos levitas assegura a instrução espiritual em todos os cantos do território. O desentendimento inicial sobre o altar oriental é resolvido com diálogo pastoral sóbrio, evitando uma guerra fratricida e preservando a unidade nacional.',
    life_application: 'Busque o diálogo e a clareza antes de precipitar julgamentos sobre as intenções de irmãos. Cultive a moderação e proteja a paz dentro da comunidade da fé.'
  },
  {
    book: 'Josué',
    chapter: 22,
    section_order: 1,
    section_title: 'Cidades de Refúgio, Herança Levítica e o Altar do Testemunho',
    verse_range: '1-34',
    biblical_text: 'São consagradas seis cidades de refúgio para o homicida involuntário; quarenta e oito cidades são dadas aos levitas dispersos pela nação; as tribos do oriente erguem o altar \'Ede\' junto ao Jordão como memorial de unidade fraterna.',
    exposition: 'A distribuição dos levitas assegura a instrução espiritual em todos os cantos do território. O desentendimento inicial sobre o altar oriental é resolvido com diálogo pastoral sóbrio, evitando uma guerra fratricida e preservando a unidade nacional.',
    life_application: 'Busque o diálogo e a clareza antes de precipitar julgamentos sobre as intenções de irmãos. Cultive a moderação e proteja a paz dentro da comunidade da fé.'
  },

  // --- Bloco 8: Josué 23 a 24 ---
  // "O Discurso de Despedida e o Pacto Solene em Siquém"
  {
    book: 'Josué',
    chapter: 23,
    section_order: 1,
    section_title: 'O Discurso de Despedida e o Pacto Solene em Siquém',
    verse_range: '1-16',
    biblical_text: 'Josué reúne todo o povo em Siquém, lembra o favor gracioso desde além do Eufrates e convoca a todos à escolha irrevogável: \'Escolhei hoje a quem sirvais; eu e a minha casa serviremos ao Senhor\'. O povo ratifica a aliança e Josué é sepultado em paz.',
    exposition: 'O livro conclui onde a jornada de Abraão começou: em Siquém. Josué rejeita a religiosidade tíbia ou acomodada, exigindo decisão consciente e sincera. O testemunho de sua vida inspira a fidelidade da geração seguinte.',
    life_application: 'Assuma a responsabilidade espiritual de liderar o seu lar com retidão. Tome uma decisão diária, inegociável e visível de servir ao Senhor com amor e fidelidade.'
  },
  {
    book: 'Josué',
    chapter: 24,
    section_order: 1,
    section_title: 'O Discurso de Despedida e o Pacto Solene em Siquém',
    verse_range: '1-33',
    biblical_text: 'Josué reúne todo o povo em Siquém, lembra o favor gracioso desde além do Eufrates e convoca a todos à escolha irrevogável: \'Escolhei hoje a quem sirvais; eu e a minha casa serviremos ao Senhor\'. O povo ratifica a aliança e Josué é sepultado em paz.',
    exposition: 'O livro conclui onde a jornada de Abraão começou: em Siquém. Josué rejeita a religiosidade tíbia ou acomodada, exigindo decisão consciente e sincera. O testemunho de sua vida inspira a fidelidade da geração seguinte.',
    life_application: 'Assuma a responsabilidade espiritual de liderar o seu lar com retidão. Tome uma decisão diária, inegociável e visível de servir ao Senhor com amor e fidelidade.'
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

insertMany(josueExpositions);

const totalJosue = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Josué') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Josué') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de Josué concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Josué: ${totalJosue.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Josué: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Livros na base (${allBooks.length}): ${allBooks.map(b => b.book).join(', ')}\n`);
