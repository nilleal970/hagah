import Database from 'better-sqlite3';
import path from 'path';

// 1. Conexão com o banco de dados SQLite
const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

interface ExpositionSection {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const sections: ExpositionSection[] = [
  {
    book: 'Salmos',
    chapter: 90,
    section_order: 1,
    section_title: 'A Oração de Moisés: A Morada Eterna, a Finitude Humana e o Coração Sábio',
    verse_range: '1-17',
    biblical_text: 'Moisés proclama que o Senhor tem sido refúgio de geração em geração, antes que os montes nascessem e a terra fosse formada, de eternidade a eternidade; contrapõe a grandeza divina à fragilidade mortal: mil anos aos olhos de Deus são como o dia de ontem que passou e uma vigília da noite; a vida humana assemelha-se à relva matutina que brota e à tarde é ceifada e seca; os dias terminam como um breve suspiro; suplica: "Ensina-nos a contar os nossos dias, para que alcancemos coração sábio"; pede que a graça do Senhor se manifeste e confirme a obra de nossas mãos.',
    exposition: 'O Salmo 90 abre o Livro IV com a única oração atribuída a Moisés no Saltério, estrategicamente posicionada após a crise do exílio do Salmo 89. O salmista lembra à comunidade em ruínas que a estabilidade do povo de Deus não dependia primariamente da monarquia de Jerusalém, mas do próprio Criador transcendente que tem sido morada protetora para o Seu povo desde o deserto.',
    life_application: 'Reconheça a brevidade e o valor de cada dia que Deus lhe concede. Peça discernimento para priorizar o que tem relevância eterna, descansando na soberania dAquele que permanece imutável através das gerações.'
  },
  {
    book: 'Salmos',
    chapter: 91,
    section_order: 1,
    section_title: 'O Esconderijo do Altíssimo: A Sombra Protetora, as Penas Santas e a Vitória sobre o Medo',
    verse_range: '1-16',
    biblical_text: 'Aquele que habita no esconderijo do Altíssimo e descansa à sombra do Onipotente declara que o Senhor é seu refúgio e fortaleza; Deus livra do laço do passarinheiro e da peste perniciosa, cobrindo com Suas penas protetoras sob cujas asas há refúgio e verdade como escudo; não haverá pavor perante o terror noturno, nem a flecha de dia, nem a praga nas trevas; mil cairão ao lado e dez mil à direita, mas o mal não atingirá o fiel; anjos recebem ordem de guarda nos caminhos; o oráculo divino encerra prometendo livramento, honra e longevidade a quem conhece o Seu nome.',
    exposition: 'O Salmo 91 é um clássico poema de asilo e confiança inabalável na providência invisível de Deus. O texto não oferece um amuleto supersticioso de imunidade mágica (conforme desmascarado por Jesus perante a distorção satânica no deserto), mas fundamenta a serenidade da alma na certeza de que a vida do fiel está soberanamente resguardada sob a aliança compassiva do Altíssimo.',
    life_application: 'Faça da presença de Deus a sua morada diária e o seu lugar secreto de oração. Não se deixe paralisar pelo medo diante de notícias alarmantes ou momentos de perigo; confie na fidelidade e no amparo contínuo do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 92,
    section_order: 1,
    section_title: 'O Cântico do Sábado: A Palma que Floresce, o Cedro do Líbano e a Frutificação na Velhice',
    verse_range: '1-15',
    biblical_text: 'Cântico para o dia de sábado celebrando quão bom é render graças e cantar louvores ao Altíssimo, anunciando de manhã a misericórdia e à noite a fidelidade com instrumentos de dez cordas e saltério; o insensato não compreende que, embora os ímpios brotem como a erva, serão destruídos para sempre, enquanto o Senhor é exaltado eternamente; o justo, ungido com óleo fresco, florescerá como a palmeira e crescerá como o cedro no Líbano; plantados na Casa do Senhor, na velhice ainda darão frutos vigorosos e cheios de seiva, proclamando a retidão de Deus.',
    exposition: 'O Salmo 92 prescreve a espiritualidade do descanso sabático como contemplação jubilosa das obras e juízos do Criador. A antítese poética entre a "erva efêmera" dos malfeitores e as "árvores nobres" (palmeira e cedro) plantadas no santuário atesta que a longevidade frutífera do justo nasce da raiz espiritual nutrida na comunhão com a Casa de Deus.',
    life_application: 'Reserve momentos conscientes de descanso espiritual para agradecer a Deus pelas Suas obras e provisão. Cuide da sua vida espiritual para que, em todas as etapas — inclusive na maturidade e velhice —, você continue frutificando e transmitindo vigor de esperança.'
  },
  {
    book: 'Salmos',
    chapter: 93,
    section_order: 1,
    section_title: 'A Majestade Cósmica de Javé: O Trono Inabalável e as Grandes Águas Silenciadas',
    verse_range: '1-5',
    biblical_text: 'O Senhor reina e vestiu-se de majestade e fortaleza com que se cingiu; o mundo foi firmado de modo que não se pode abalar; o trono divino está estabelecido desde a antiguidade e Deus existe desde a eternidade; os rios levantam sua voz, os rios levantam o seu bramido fragoroso; mais poderoso do que o bramido das grandes águas e mais potente do que as vagas bravias do mar é o Senhor nas alturas celestes; Seus testemunhos são dignos de inteira fé e a santidade convém à Sua casa para sempre.',
    exposition: 'O Salmo 93 inaugura o bloco teológico dos "Salmos da Entronização de Javé" (Salmos 93 a 99). O poema despoja os mitos pagãos das divindades do caos marinho, estabelecendo que a turbulência das vagas e das nações rebeldes é impotente diante do trono pré-temporal e da palavra inabalável de Javé, cuja morada é revestida de santidade permanente.',
    life_application: 'Descanse na autoridade soberana de Deus diante de qualquer cenário de instabilidade cósmica, política ou pessoal. O Senhor reina acima do bramido das tempestades deste mundo; firme seus passos na solidez da Sua Palavra.'
  },
  {
    book: 'Salmos',
    chapter: 94,
    section_order: 1,
    section_title: 'O Deus das Vinganças e o Mestre Compassivo: O Juízo contra a Injustiça e o Consolo nas Aflições',
    verse_range: '1-23',
    biblical_text: 'O salmista clama ao Deus das vindicações justas para que Se resplandeça contra os soberbos que oprimem o povo, matam viúvas e órfãos e dizem que o Senhor não vê; repreende os néscios perguntando: "Aquele que fez o ouvido, não ouvirá? E o que formou o olho, não verá?"; exalta o homem a quem Deus disciplina na Lei dando-lhe descanso nos dias de adversidade; afirma que, quando pensou que o pé vacilava, a misericórdia o susteve; "na multidão dos meus cuidados dentro de mim, as tuas consolações alegram a minha alma"; o Senhor é sua rocha inexpugnável.',
    exposition: 'O Salmo 94 refuta o cinismo social com a lógica irrefutável da criação sensorial: o Arquiteto biológico dos olhos e ouvidos humanos não pode ser cego ou surdo perante a violência perpetrada contra os vulneráveis. O ápice devocional reside no consolo íntimo que dissipa a multidão de angústias interiores, convertendo a aflição em tranquilidade apoiada na rocha protetora.',
    life_application: 'Não se deixe dominar pela ansiedade perante a injustiça ou aparente silêncio das autoridades humanas. Lembre-se de que Deus tudo vê e tudo ouve; entregue suas preocupações íntimas ao Senhor e deixe que as consolações da Sua graça tragam alegria à sua alma.'
  },
  {
    book: 'Salmos',
    chapter: 95,
    section_order: 1,
    section_title: 'O Convite ao Louvor e a Advertência de Meribá: O Rebanho Pastoral e o Descanso Sagrado',
    verse_range: '1-11',
    biblical_text: 'A assembleia é conclamada a cantar com júbilo à Rocha da salvação e apresentar-se diante dEle com ações de graças e salmos; o Senhor é o grande Deus e Rei supremo acima de todos os deuses, em cujas mãos estão as profundezas da terra e as alturas dos montes, sendo dEle o mar que Ele fez; convida: "Vinde, adoremos e prostremo-nos; ajoelhemos diante do Senhor que nos criou, porque ele é o nosso Deus e nós povo do seu pasto"; contudo, soa a advertência solene: "Hoje, se ouvirdes a sua voz, não endureçais o vosso coração como em Meribá e Massá", para não perder o descanso prometido.',
    exposition: 'O Salmo 95 é uma das mais célebres liturgias de entrada cúltica da tradição bíblica (o Venite clássico), combinando celebração da soberania criadora e prostração humilde perante o Bom Pastor. A súbita advertência profética final (retomada em Hebreus 3 e 4) ensina que o culto autêntico exige obediência imediata da vontade, e não mero entusiasmo cerimonial passageiro.',
    life_application: 'Aproxime-se de Deus com louvor genuíno e coração humilde que se prostra em adoração. Ao ouvir a instrução da Palavra hoje, não endureça sua mente nem adie atitudes corretas; responda com obediência e desfrute da paz do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 96,
    section_order: 1,
    section_title: 'O Cântico Novo a Todas as Nações: A Glória de Javé sobre os Ídolos e a Alegria da Natureza',
    verse_range: '1-13',
    biblical_text: 'Toda a terra é convocada a entoar um cântico novo ao Senhor, bendizendo Seu nome e proclamando Sua salvação dia após dia; anuncia Sua glória entre as nações gentílicas e Suas maravilhas entre todos os povos, pois todos os deuses das nações são ídolos vãos, mas o Senhor fez os céus; tributai ao Senhor glória e força, trazei oferendas e entrai nos Seus átrios na beleza da santidade; "dizei entre as nações: O Senhor reina!"; alegrem-se os céus, regozije-se a terra, brame o mar e exultem os campos com as árvores da floresta diante do Senhor que vem para julgar a terra com justiça e os povos com fidelidade.',
    exposition: 'O Salmo 96 é um hino missionário de entronização cósmica de Javé (paralelo a 1 Crônicas 16): a vacuidade estéril dos ídolos pagãos (\'elilim) é desmascarada perante o Deus que arquitetou o firmamento cósmico. A personificação poética dos oceanos, florestas e campos que dançam de júbilo anuncia a restauração escatológica integral sob o governo do Justo Juiz.',
    life_application: 'Proclame com suas atitudes e palavras a grandeza e a salvação de Deus no meio em que você vive. Rejeite qualquer apego a ilusões mundanas e viva com a alegria radiante de quem sabe que o Senhor governa a história com amor e retidão.'
  },
  {
    book: 'Salmos',
    chapter: 97,
    section_order: 1,
    section_title: 'O Senhor Reina e a Terra se Regozija: Nuvens e Justiça, Montes Derretidos e Luz ao Justo',
    verse_range: '1-12',
    biblical_text: 'O Senhor reina e a terra exulta com a multidão das ilhas distantes; nuvens densas e escuridão estão ao redor dEle, tendo a justiça e o juízo como base do Seu trono; fogo vai adiante dEle consumindo adversários; Seus relâmpagos iluminam o mundo e a terra estremece; os montes derretem-se como cera na presença do Soberano de toda a terra; os céus anunciam Sua justiça e todos os povos contemplam Sua glória; envergonhem-se os que servem a imagens de escultura; Sião ouve e se alegra; "a luz é semeada para o justo, e a alegria para os retos de coração".',
    exposition: 'O Salmo 97 articula uma teofania régia comparável à revelação do Sinai: o Criador manifesta-Se com elementos de majestade cósmica para afirmar a justiça como fundamento irrevogável do Seu governo. A belíssima metáfora da "luz semeada para o justo" assegura que a fidelidade ética, mesmo em noites de provação, germinará em colheitas abundantes de júbilo e salvação.',
    life_application: 'Alegre-se na certeza de que a justiça e a retidão são as bases inabaláveis do governo de Deus sobre a terra. Deteste o mal, permaneça no caminho da integridade e confie que a luz da bênção divina germinará com abundância na sua jornada.'
  },
  {
    book: 'Salmos',
    chapter: 98,
    section_order: 1,
    section_title: 'O Cântico Novo da Vitória Consumada: A Harpa, o Som da Corneta e os Rios que Batem Palmas',
    verse_range: '1-9',
    biblical_text: 'Cantai ao Senhor um cântico novo, porque fez maravilhas; a Sua destra e o Seu braço santo Lhe alcançaram a vitória; o Senhor manifestou a Sua salvação e revelou a Sua justiça perante os olhos das nações; lembrou-se da Sua misericórdia e fidelidade para com a casa de Israel, e todos os confins da terra viram a salvação do nosso Deus; celebrai com júbilo tocando harpas com voz de salmo, cornetas e o sonido de trombetas perante o Rei, o Senhor; brame o mar e a sua plenitude; "os rios batam palmas e juntos cantem de júbilo os montes perante o Senhor, porque vem julgar a terra com equidade".',
    exposition: 'O Salmo 98 sintetiza o júbilo escatológico pela redenção consumada (ecoando o cântico de Maria, o Magnificat, em Lucas 1). A orquestra humana de cordas e metais é acompanhada pelo coro cósmico onde oceanos rugem e rios "batem palmas", transformando a expectativa do juízo divino em festa de libertação universal da criação.',
    life_application: 'Louve a Deus com entusiasmo e gratidão pelas vitórias e intervenções graciosas operadas na sua vida. Deixe que o seu testemunho irradie alegria e esperança, celebrando a certeza de que o Senhor governa tudo com fidelidade e amor.'
  }
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = 'Salmos' AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Salmos'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Salmos' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Salmos 90 a 98 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
