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

// Juízes possui 21 capítulos; Rute possui 4 capítulos
const juizesERuteExpositions: ExpositionSeed[] = [
  // ==========================================
  // --- LIVRO DE JUÍZES (Capítulos 1 a 21) ---
  // ==========================================

  // Bloco 1: Juízes 1 a 3
  // "O Ciclo Espiral: Desobediência, Otniel, Eúde e Sangar"
  {
    book: 'Juízes',
    chapter: 1,
    section_order: 1,
    section_title: 'O Ciclo Espiral: Desobediência, Otniel, Eúde e Sangar',
    verse_range: '1-36',
    biblical_text: 'Israel deixa de expulsar os cananeus; surge uma geração que não conhecia o Senhor nem Suas obras. Instala-se o ciclo recorrente: apostasia, opressão, clamor, envio do juiz libertador e novo declínio.',
    exposition: 'A falha na transmissão da fé gera relativismo moral imediato. Deus levanta libertadores improváveis: Otniel pela fidelidade familiar, Eúde pela ousadia estratégica e Sangar com uma aguilhada de bois, demonstrando que a redenção procede unicamente do Senhor.',
    life_application: 'Não negligencie o ensino dos fundamentos da fé no lar. Deus usa instrumentos improváveis e recursos simples para libertar aqueles que se humilham em arrependimento sincero.'
  },
  {
    book: 'Juízes',
    chapter: 2,
    section_order: 1,
    section_title: 'O Ciclo Espiral: Desobediência, Otniel, Eúde e Sangar',
    verse_range: '1-23',
    biblical_text: 'Israel deixa de expulsar os cananeus; surge uma geração que não conhecia o Senhor nem Suas obras. Instala-se o ciclo recorrente: apostasia, opressão, clamor, envio do juiz libertador e novo declínio.',
    exposition: 'A falha na transmissão da fé gera relativismo moral imediato. Deus levanta libertadores improváveis: Otniel pela fidelidade familiar, Eúde pela ousadia estratégica e Sangar com uma aguilhada de bois, demonstrando que a redenção procede unicamente do Senhor.',
    life_application: 'Não negligencie o ensino dos fundamentos da fé no lar. Deus usa instrumentos improváveis e recursos simples para libertar aqueles que se humilham em arrependimento sincero.'
  },
  {
    book: 'Juízes',
    chapter: 3,
    section_order: 1,
    section_title: 'O Ciclo Espiral: Desobediência, Otniel, Eúde e Sangar',
    verse_range: '1-31',
    biblical_text: 'Israel deixa de expulsar os cananeus; surge uma geração que não conhecia o Senhor nem Suas obras. Instala-se o ciclo recorrente: apostasia, opressão, clamor, envio do juiz libertador e novo declínio.',
    exposition: 'A falha na transmissão da fé gera relativismo moral imediato. Deus levanta libertadores improváveis: Otniel pela fidelidade familiar, Eúde pela ousadia estratégica e Sangar com uma aguilhada de bois, demonstrando que a redenção procede unicamente do Senhor.',
    life_application: 'Não negligencie o ensino dos fundamentos da fé no lar. Deus usa instrumentos improváveis e recursos simples para libertar aqueles que se humilham em arrependimento sincero.'
  },

  // Bloco 2: Juízes 4 a 5
  // "Débora, Baraque e o Cântico de Triunfo contra Sísera"
  {
    book: 'Juízes',
    chapter: 4,
    section_order: 1,
    section_title: 'Débora, Baraque e o Cântico de Triunfo contra Sísera',
    verse_range: '1-24',
    biblical_text: 'Débora julga sob a palmeira e convoca Baraque para o combate; Jael executa Sísera na tenda; o capítulo 5 entoa o grande hino comemorativo da vitória divina.',
    exposition: 'A liderança corajosa e profética de Débora contrasta com a vacilação de lideranças masculinas da época. A vitória é celebrada em poesia lírica de louvor, reafirmando que até as estrelas desde as suas órbitas pelejam a favor do povo de Deus.',
    life_application: 'Não se esconda atrás de inseguranças quando Deus convocar você para agir com coragem. Coloque seus dons à disposição da verdade e celebre cada livramento com gratidão.'
  },
  {
    book: 'Juízes',
    chapter: 5,
    section_order: 1,
    section_title: 'Débora, Baraque e o Cântico de Triunfo contra Sísera',
    verse_range: '1-31',
    biblical_text: 'Débora julga sob a palmeira e convoca Baraque para o combate; Jael executa Sísera na tenda; o capítulo 5 entoa o grande hino comemorativo da vitória divina.',
    exposition: 'A liderança corajosa e profética de Débora contrasta com a vacilação de lideranças masculinas da época. A vitória é celebrada em poesia lírica de louvor, reafirmando que até as estrelas desde as suas órbitas pelejam a favor do povo de Deus.',
    life_application: 'Não se esconda atrás de inseguranças quando Deus convocar você para agir com coragem. Coloque seus dons à disposição da verdade e celebre cada livramento com gratidão.'
  },

  // Bloco 3: Juízes 6 a 8
  // "Gideão: Da Lagar de Trigo aos Trezentos com Tochas e Cântaros"
  {
    book: 'Juízes',
    chapter: 6,
    section_order: 1,
    section_title: 'Gideão: Da Lagar de Trigo aos Trezentos com Tochas e Cântaros',
    verse_range: '1-40',
    biblical_text: 'Gideão malha o trigo no lagar com medo dos midianitas; o Anjo do Senhor o chama de \'homem valoroso\'; Deus reduz o exército de trinta e dois mil para apenas trezentos homens com cântaros, tochas e trombetas.',
    exposition: 'Deus vê o potencial transformado pela Sua graça, não a fraqueza momentânea. A redução intencional das tropas retira qualquer possibilidade de jactância humana, provando que a salvação pertence exclusivamente ao Senhor.',
    life_application: 'Deus não precisa de maiorias expressivas ou soberba humana para operar maravilhas. Quando nos reconhecemos pequenos, o poder do Todo-Poderoso aperfeiçoa-se na nossa fraqueza.'
  },
  {
    book: 'Juízes',
    chapter: 7,
    section_order: 1,
    section_title: 'Gideão: Da Lagar de Trigo aos Trezentos com Tochas e Cântaros',
    verse_range: '1-25',
    biblical_text: 'Gideão malha o trigo no lagar com medo dos midianitas; o Anjo do Senhor o chama de \'homem valoroso\'; Deus reduz o exército de trinta e dois mil para apenas trezentos homens com cântaros, tochas e trombetas.',
    exposition: 'Deus vê o potencial transformado pela Sua graça, não a fraqueza momentânea. A redução intencional das tropas retira qualquer possibilidade de jactância humana, provando que a salvação pertence exclusivamente ao Senhor.',
    life_application: 'Deus não precisa de maiorias expressivas ou soberba humana para operar maravilhas. Quando nos reconhecemos pequenos, o poder do Todo-Poderoso aperfeiçoa-se na nossa fraqueza.'
  },
  {
    book: 'Juízes',
    chapter: 8,
    section_order: 1,
    section_title: 'Gideão: Da Lagar de Trigo aos Trezentos com Tochas e Cântaros',
    verse_range: '1-35',
    biblical_text: 'Gideão malha o trigo no lagar com medo dos midianitas; o Anjo do Senhor o chama de \'homem valoroso\'; Deus reduz o exército de trinta e dois mil para apenas trezentos homens com cântaros, tochas e trombetas.',
    exposition: 'Deus vê o potencial transformado pela Sua graça, não a fraqueza momentânea. A redução intencional das tropas retira qualquer possibilidade de jactância humana, provando que a salvação pertence exclusivamente ao Senhor.',
    life_application: 'Deus não precisa de maiorias expressivas ou soberba humana para operar maravilhas. Quando nos reconhecemos pequenos, o poder do Todo-Poderoso aperfeiçoa-se na nossa fraqueza.'
  },

  // Bloco 4: Juízes 9 a 12
  // "A Tirania de Abimeleque e os Dilemas de Jefté"
  {
    book: 'Juízes',
    chapter: 9,
    section_order: 1,
    section_title: 'A Tirania de Abimeleque e os Dilemas de Jefté',
    verse_range: '1-57',
    biblical_text: 'A usurpação sangrenta de Abimeleque em Siquém ilustrada pela parábola das árvores de Jotão; o surgimento dos juízes menores; e o voto precipitado de Jefté ao enfrentar os amonitas.',
    exposition: 'A ambição política desprovida do temor a Deus gera tirania e autodestruição comunitária. A tragédia de Jefté adverte com firmeza contra a religiosidade sincrética e a formulação de promessas precipitadas nascidas da ansiedade carnal.',
    life_application: 'Cuidado com ambições desmedidas e votos impensados. Seja prudente nas palavras e confie na graça de Deus sem tentar negociar barganhas com o sagrado.'
  },
  {
    book: 'Juízes',
    chapter: 10,
    section_order: 1,
    section_title: 'A Tirania de Abimeleque e os Dilemas de Jefté',
    verse_range: '1-18',
    biblical_text: 'A usurpação sangrenta de Abimeleque em Siquém ilustrada pela parábola das árvores de Jotão; o surgimento dos juízes menores; e o voto precipitado de Jefté ao enfrentar os amonitas.',
    exposition: 'A ambição política desprovida do temor a Deus gera tirania e autodestruição comunitária. A tragédia de Jefté adverte com firmeza contra a religiosidade sincrética e a formulação de promessas precipitadas nascidas da ansiedade carnal.',
    life_application: 'Cuidado com ambições desmedidas e votos impensados. Seja prudente nas palavras e confie na graça de Deus sem tentar negociar barganhas com o sagrado.'
  },
  {
    book: 'Juízes',
    chapter: 11,
    section_order: 1,
    section_title: 'A Tirania de Abimeleque e os Dilemas de Jefté',
    verse_range: '1-40',
    biblical_text: 'A usurpação sangrenta de Abimeleque em Siquém ilustrada pela parábola das árvores de Jotão; o surgimento dos juízes menores; e o voto precipitado de Jefté ao enfrentar os amonitas.',
    exposition: 'A ambição política desprovida do temor a Deus gera tirania e autodestruição comunitária. A tragédia de Jefté adverte com firmeza contra a religiosidade sincrética e a formulação de promessas precipitadas nascidas da ansiedade carnal.',
    life_application: 'Cuidado com ambições desmedidas e votos impensados. Seja prudente nas palavras e confie na graça de Deus sem tentar negociar barganhas com o sagrado.'
  },
  {
    book: 'Juízes',
    chapter: 12,
    section_order: 1,
    section_title: 'A Tirania de Abimeleque e os Dilemas de Jefté',
    verse_range: '1-15',
    biblical_text: 'A usurpação sangrenta de Abimeleque em Siquém ilustrada pela parábola das árvores de Jotão; o surgimento dos juízes menores; e o voto precipitado de Jefté ao enfrentar os amonitas.',
    exposition: 'A ambição política desprovida do temor a Deus gera tirania e autodestruição comunitária. A tragédia de Jefté adverte com firmeza contra a religiosidade sincrética e a formulação de promessas precipitadas nascidas da ansiedade carnal.',
    life_application: 'Cuidado com ambições desmedidas e votos impensados. Seja prudente nas palavras e confie na graça de Deus sem tentar negociar barganhas com o sagrado.'
  },

  // Bloco 5: Juízes 13 a 16
  // "Sansão: Voto Nazireu, Força Sobrenatural e a Queda em Dalila"
  {
    book: 'Juízes',
    chapter: 13,
    section_order: 1,
    section_title: 'Sansão: Voto Nazireu, Força Sobrenatural e a Queda em Dalila',
    verse_range: '1-25',
    biblical_text: 'O nascimento milagroso anunciado pelo Anjo; a consagração nazireia violada progressivamente; a sedução mortal nos braços de Dalila e o clamor derradeiro entre as colunas do templo filisteu.',
    exposition: 'Sansão personifica a própria tragédia de Israel: extraordinariamente dotado de poder e carismas pelo Espírito, mas vulnerável às paixões dos olhos e à falta de domínio próprio. Seu sacrifício final restaura a dignidade da sua vocação pela via do arrependimento.',
    life_application: 'Carisma e dons espirituais jamais substituem o caráter e o autodomínio. Vigie suas fraquezas secretas e não brinque com concessões que corroem o seu propósito de vida.'
  },
  {
    book: 'Juízes',
    chapter: 14,
    section_order: 1,
    section_title: 'Sansão: Voto Nazireu, Força Sobrenatural e a Queda em Dalila',
    verse_range: '1-20',
    biblical_text: 'O nascimento milagroso anunciado pelo Anjo; a consagração nazireia violada progressivamente; a sedução mortal nos braços de Dalila e o clamor derradeiro entre as colunas do templo filisteu.',
    exposition: 'Sansão personifica a própria tragédia de Israel: extraordinariamente dotado de poder e carismas pelo Espírito, mas vulnerável às paixões dos olhos e à falta de domínio próprio. Seu sacrifício final restaura a dignidade da sua vocação pela via do arrependimento.',
    life_application: 'Carisma e dons espirituais jamais substituem o caráter e o autodomínio. Vigie suas fraquezas secretas e não brinque com concessões que corroem o seu propósito de vida.'
  },
  {
    book: 'Juízes',
    chapter: 15,
    section_order: 1,
    section_title: 'Sansão: Voto Nazireu, Força Sobrenatural e a Queda em Dalila',
    verse_range: '1-20',
    biblical_text: 'O nascimento milagroso anunciado pelo Anjo; a consagração nazireia violada progressivamente; a sedução mortal nos braços de Dalila e o clamor derradeiro entre as colunas do templo filisteu.',
    exposition: 'Sansão personifica a própria tragédia de Israel: extraordinariamente dotado de poder e carismas pelo Espírito, mas vulnerável às paixões dos olhos e à falta de domínio próprio. Seu sacrifício final restaura a dignidade da sua vocação pela via do arrependimento.',
    life_application: 'Carisma e dons espirituais jamais substituem o caráter e o autodomínio. Vigie suas fraquezas secretas e não brinque com concessões que corroem o seu propósito de vida.'
  },
  {
    book: 'Juízes',
    chapter: 16,
    section_order: 1,
    section_title: 'Sansão: Voto Nazireu, Força Sobrenatural e a Queda em Dalila',
    verse_range: '1-31',
    biblical_text: 'O nascimento milagroso anunciado pelo Anjo; a consagração nazireia violada progressivamente; a sedução mortal nos braços de Dalila e o clamor derradeiro entre as colunas do templo filisteu.',
    exposition: 'Sansão personifica a própria tragédia de Israel: extraordinariamente dotado de poder e carismas pelo Espírito, mas vulnerável às paixões dos olhos e à falta de domínio próprio. Seu sacrifício final restaura a dignidade da sua vocação pela via do arrependimento.',
    life_application: 'Carisma e dons espirituais jamais substituem o caráter e o autodomínio. Vigie suas fraquezas secretas e não brinque com concessões que corroem o seu propósito de vida.'
  },

  // Bloco 6: Juízes 17 a 21
  // "O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto"
  {
    book: 'Juízes',
    chapter: 17,
    section_order: 1,
    section_title: 'O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto',
    verse_range: '1-13',
    biblical_text: 'O santuário idólatra particular de Mica; a usurpação da tribo de Dã; o crime hediondo em Gibeá de Benjamim que deflagra guerra civil; e o refrão trágico: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'Os capítulos finais registram o ponto mais baixo da história do povo no período pré-monárquico. Sem submissão à Palavra e sem governo legítimo, o relativismo moral descamba em depravação, violência e destruição institucional interna.',
    life_application: 'Quando uma sociedade rejeita os padrões objetivos da justiça de Deus, o resultado é a autodestruição social e moral. Firme sua conduta na verdade revelada das Escrituras.'
  },
  {
    book: 'Juízes',
    chapter: 18,
    section_order: 1,
    section_title: 'O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto',
    verse_range: '1-31',
    biblical_text: 'O santuário idólatra particular de Mica; a usurpação da tribo de Dã; o crime hediondo em Gibeá de Benjamim que deflagra guerra civil; e o refrão trágico: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'Os capítulos finais registram o ponto mais baixo da história do povo no período pré-monárquico. Sem submissão à Palavra e sem governo legítimo, o relativismo moral descamba em depravação, violência e destruição institucional interna.',
    life_application: 'Quando uma sociedade rejeita os padrões objetivos da justiça de Deus, o resultado é a autodestruição social e moral. Firme sua conduta na verdade revelada das Escrituras.'
  },
  {
    book: 'Juízes',
    chapter: 19,
    section_order: 1,
    section_title: 'O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto',
    verse_range: '1-30',
    biblical_text: 'O santuário idólatra particular de Mica; a usurpação da tribo de Dã; o crime hediondo em Gibeá de Benjamim que deflagra guerra civil; e o refrão trágico: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'Os capítulos finais registram o ponto mais baixo da história do povo no período pré-monárquico. Sem submissão à Palavra e sem governo legítimo, o relativismo moral descamba em depravação, violência e destruição institucional interna.',
    life_application: 'Quando uma sociedade rejeita os padrões objetivos da justiça de Deus, o resultado é a autodestruição social e moral. Firme sua conduta na verdade revelada das Escrituras.'
  },
  {
    book: 'Juízes',
    chapter: 20,
    section_order: 1,
    section_title: 'O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto',
    verse_range: '1-48',
    biblical_text: 'O santuário idólatra particular de Mica; a usurpação da tribo de Dã; o crime hediondo em Gibeá de Benjamim que deflagra guerra civil; e o refrão trágico: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'Os capítulos finais registram o ponto mais baixo da história do povo no período pré-monárquico. Sem submissão à Palavra e sem governo legítimo, o relativismo moral descamba em depravação, violência e destruição institucional interna.',
    life_application: 'Quando uma sociedade rejeita os padrões objetivos da justiça de Deus, o resultado é a autodestruição social e moral. Firme sua conduta na verdade revelada das Escrituras.'
  },
  {
    book: 'Juízes',
    chapter: 21,
    section_order: 1,
    section_title: 'O Caos Moral e a Anarquia Religiosa: Cada um Fazia o que Parecia Reto',
    verse_range: '1-25',
    biblical_text: 'O santuário idólatra particular de Mica; a usurpação da tribo de Dã; o crime hediondo em Gibeá de Benjamim que deflagra guerra civil; e o refrão trágico: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'Os capítulos finais registram o ponto mais baixo da história do povo no período pré-monárquico. Sem submissão à Palavra e sem governo legítimo, o relativismo moral descamba em depravação, violência e destruição institucional interna.',
    life_application: 'Quando uma sociedade rejeita os padrões objetivos da justiça de Deus, o resultado é a autodestruição social e moral. Firme sua conduta na verdade revelada das Escrituras.'
  },

  // ==========================================
  // --- LIVRO DE RUTE (Capítulos 1 a 4) ------
  // ==========================================

  // Bloco 1: Rute 1 a 2
  // "A Amargura de Noemi, a Lealdade de Rute e a Graça nas Searas de Boaz"
  {
    book: 'Rute',
    chapter: 1,
    section_order: 1,
    section_title: 'A Amargura de Noemi, a Lealdade de Rute e a Graça nas Searas de Boaz',
    verse_range: '1-22',
    biblical_text: 'Noemi perde marido e filhos em Moabe e retorna a Belém amargurada; Rute declara lealdade inegociável (\'o teu Deus será o meu Deus\'); Rute respiga espigas no campo do nobre Boaz, que lhe estende proteção generosa.',
    exposition: 'No cenário sombrio da era dos Juízes, a história de Rute brilha como um farol de afeto pactual (Hesed). A providência divina guia os passos silenciosos da jovem viúva estrangeira até a herança exata do homem que pode resgatá-la.',
    life_application: 'Mesmo nas maiores perdas da vida, Deus trabalha nos bastidores para restaurar a esperança. A lealdade e o caráter honrado abrem portas providenciais onde tudo parecia cinzas.'
  },
  {
    book: 'Rute',
    chapter: 2,
    section_order: 1,
    section_title: 'A Amargura de Noemi, a Lealdade de Rute e a Graça nas Searas de Boaz',
    verse_range: '1-23',
    biblical_text: 'Noemi perde marido e filhos em Moabe e retorna a Belém amargurada; Rute declara lealdade inegociável (\'o teu Deus será o meu Deus\'); Rute respiga espigas no campo do nobre Boaz, que lhe estende proteção generosa.',
    exposition: 'No cenário sombrio da era dos Juízes, a história de Rute brilha como um farol de afeto pactual (Hesed). A providência divina guia os passos silenciosos da jovem viúva estrangeira até a herança exata do homem que pode resgatá-la.',
    life_application: 'Mesmo nas maiores perdas da vida, Deus trabalha nos bastidores para restaurar a esperança. A lealdade e o caráter honrado abrem portas providenciais onde tudo parecia cinzas.'
  },

  // Bloco 2: Rute 3 a 4
  // "A Eira, o Resgate pelo Parente Remidor e a Linhagem do Messias"
  {
    book: 'Rute',
    chapter: 3,
    section_order: 1,
    section_title: 'A Eira, o Resgate pelo Parente Remidor e a Linhagem do Messias',
    verse_range: '1-18',
    biblical_text: 'Rute deita-se aos pés de Boaz na eira pedindo cobertura; Boaz cumpre solenemente os trâmites legais do resgate na porta da cidade; nasce Obede, pai de Jessé e avô do rei Davi.',
    exposition: 'Boaz atua como tipo perfeito do Goel (o Parente Remidor que assume a dívida e restaura a herança), prenunciando a obra redentora de Jesus Cristo. Uma mulher moabita é inserida pela graça na genealogia real e messiânica.',
    life_application: 'Cristo é o nosso Parente Remidor que pagou a dívida do nosso pecado e nos resgatou para a Sua família eterna. Descanse na perfeita providência e fidelidade do Senhor.'
  },
  {
    book: 'Rute',
    chapter: 4,
    section_order: 1,
    section_title: 'A Eira, o Resgate pelo Parente Remidor e a Linhagem do Messias',
    verse_range: '1-22',
    biblical_text: 'Rute deita-se aos pés de Boaz na eira pedindo cobertura; Boaz cumpre solenemente os trâmites legais do resgate na porta da cidade; nasce Obede, pai de Jessé e avô do rei Davi.',
    exposition: 'Boaz atua como tipo perfeito do Goel (o Parente Remidor que assume a dívida e restaura a herança), prenunciando a obra redentora de Jesus Cristo. Uma mulher moabita é inserida pela graça na genealogia real e messiânica.',
    life_application: 'Cristo é o nosso Parente Remidor que pagou a dívida do nosso pecado e nos resgatou para a Sua família eterna. Descanse na perfeita providência e fidelidade do Senhor.'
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

insertMany(juizesERuteExpositions);

const totalJuizes = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Juízes') as { count: number };
const chaptersJuizes = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Juízes') as { chapter: number }[];

const totalRute = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Rute') as { count: number };
const chaptersRute = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Rute') as { chapter: number }[];

const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de Juízes e Rute concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Juízes: ${totalJuizes.count} (Capítulos: ${chaptersJuizes.length})`);
console.log(`📖 Total de Seções Expositivas de Rute: ${totalRute.count} (Capítulos: ${chaptersRute.length})`);
console.log(`📚 Livros na base (${allBooks.length}): ${allBooks.map(b => b.book).join(', ')}\n`);
