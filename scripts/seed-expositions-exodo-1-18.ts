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
  // Êxodo 1
  {
    book: 'Êxodo',
    chapter: 1,
    section_order: 1,
    section_title: 'A Opressão no Egito e a Coragem das Parteiras',
    verse_range: '1-22',
    biblical_text: 'Levantou-se um novo rei sobre o Egito que não conhecera a José... Porém as parteiras temeram a Deus e não fizeram como lhes ordenara o rei do Egito...',
    exposition: 'O crescimento extraordinário de Israel no Egito desperta o pavor tirânico do novo Faraó, que impõe trabalhos forçados e decreta o infanticídio dos meninos hebreus. No entanto, as parteiras Sifrá e Puá temem mais a Deus do que ao soberano temporal, desafiando o decreto de morte com fé desassombrada.',
    life_application: 'Quando as imposições da cultura confrontarem os valores sagrados da vida e da justiça de Deus, obedeça a Deus antes que aos homens. O temor ao Senhor vence o medo dos tiranos.'
  },

  // Êxodo 2
  {
    book: 'Êxodo',
    chapter: 2,
    section_order: 1,
    section_title: 'O Cesto no Rio, o Exílio em Midiã e o Gemido Ouvido nos Céus',
    verse_range: '1-25',
    biblical_text: 'E a filha de Faraó o viu, compadeceu-se dele e disse: É menino dos hebreus... Ouvindo Deus o seu gemido, lembrou-se da sua aliança com Abraão, com Isaque e com Jacó.',
    exposition: 'A fé e a criatividade de Joquebede colocam o menino Moisés nas águas do Nilo dentro de um cesto betumado, sendo acolhido pela própria filha de Faraó. Anos mais tarde, ao tentar intervir na força do próprio braço, Moisés fracassa e foge para Midiã, onde passa quarenta anos no anonimato pastoril sendo lapidado pelo Senhor.',
    life_application: 'Não confie na força da carne ou na precipitação humana para realizar os planos de Deus. O Senhor escuta o clamor do coração quebrantado e age no tempo certo da Sua aliança.'
  },

  // Êxodo 3
  {
    book: 'Êxodo',
    chapter: 3,
    section_order: 1,
    section_title: 'A Sarça Ardente e a Revelação do Eu Sou',
    verse_range: '1-22',
    biblical_text: 'Apareceu-lhe o Anjo do Senhor numa chama de fogo do meio de uma sarça... Disse Deus a Moisés: EU SOU O QUE SOU... Este é o meu nome eternamente.',
    exposition: 'No sopé do monte Horebe, o fogo santo habita a fragilidade de uma sarça comum sem consumi-la, simbolizando a preservação do povo aflito pela presença de Deus. O Senhor revela Seu nome imutável e soberano (Javé: "EU SOU"), convocando Moisés para uma missão que desafiará a maior potência do mundo antigo.',
    life_application: 'Deus não escolhe pessoas baseando-se em autossuficiência humana; Ele capacita vasos frágeis com a Sua própria presença. O Deus Todo-Poderoso é tudo o que você precisa em qualquer desafio.'
  },

  // Êxodo 4
  {
    book: 'Êxodo',
    chapter: 4,
    section_order: 1,
    section_title: 'As Desculpas de Moisés, os Sinais de Poder e a Companhia de Arão',
    verse_range: '1-31',
    biblical_text: 'Disse Moisés ao Senhor: Ah! Senhor! Eu não sou eloquente... E disse o Senhor: Quem fez a boca do homem?... Não é Arão teu irmão?... Vai, pois, agora, e eu serei com a tua boca.',
    exposition: 'Moisés hesita e apresenta cinco objeções sucessivas focadas em suas próprias limitações. Deus responde com graça e paciência soberana, fornecendo sinais confirmatórios (a vara que vira serpente e a mão leprosa restaurada) e concedendo a companhia de Arão como porta-voz. O povo hebreu crê e se prostra em adoração.',
    life_application: 'Pare de justificar a inação nas suas próprias limitações. Quando Deus chama, Ele não procura eloquência pessoal, mas um coração submisso que dependa da Sua graça.'
  },

  // Êxodo 5
  {
    book: 'Êxodo',
    chapter: 5,
    section_order: 1,
    section_title: 'O Confronto com Faraó e a Piora Inicial da Crise',
    verse_range: '1-23',
    biblical_text: 'Faraó respondeu: Quem é o Senhor para que eu ouça a sua voz e deixe ir a Israel? Não conheço o Senhor, nem tampouco deixarei ir a Israel... e agravou o trabalho sobre o povo.',
    exposition: 'A primeira exigência perante Faraó parece desencadear uma derrota imediata: o monarca zomba de Deus e suspende a entrega de palha aos escravos, aumentando a carga de tijolos. O povo se volta contra Moisés, e este clama em angústia perante o Senhor.',
    life_application: 'Muitas vezes, as situações parecem piorar imediatamente antes da grande libertação. Não confunda a resistência do adversário com abandono divino; continue firme na palavra.'
  },

  // Êxodo 6
  {
    book: 'Êxodo',
    chapter: 6,
    section_order: 1,
    section_title: 'As Sete Promessas da Redenção e o Braço Estendido',
    verse_range: '1-30',
    biblical_text: 'Eu sou o Senhor... tirar-vos-ei de debaixo das cargas dos egípcios, livrar-vos-ei da sua servidão e vos resgatarei com braço estendido...',
    exposition: 'Em resposta à perplexidade de Moisés, Deus reitera a integridade do Seu nome e estabelece as promessas solenes da redenção (que inspiram os quatro cálices da Páscoa). A libertação não repousa na cooperação de Faraó, mas na autoridade soberana do Criador.',
    life_application: 'Quando as circunstâncias parecerem paralisadas, firme os seus pés nas promessas inabaláveis de Deus. O braço d\'Ele nunca perdeu o poder de resgatar Seus filhos.'
  },

  // Êxodo 7
  {
    book: 'Êxodo',
    chapter: 7,
    section_order: 1,
    section_title: 'A Vara que Engole as Serpentes e as Águas em Sangue',
    verse_range: '1-25',
    biblical_text: 'A vara de Arão engoliu as varas deles... e todas as águas que estavam no rio se tornaram em sangue...',
    exposition: 'Inicia-se o juízo contra o panteão religioso do Egito. A vara de Arão demonstrando autoridade superior contra a magia da corte e a primeira praga transformando o Nilo em sangue expõem a impotência dos deuses egípcios diante do Deus Altíssimo.',
    life_application: 'Nenhum poder espiritual ou terreno pode competir com a soberania do Senhor. Toda falsa fonte de segurança humana cai por terra perante a verdade divina.'
  },

  // Êxodo 8
  {
    book: 'Êxodo',
    chapter: 8,
    section_order: 1,
    section_title: 'Rãs, Piolhos e Moscas: O Dedo de Deus em Ação',
    verse_range: '1-32',
    biblical_text: 'Disseram os magos a Faraó: Isto é o dedo de Deus... e o Senhor fez distinção entre o Seu povo e o povo do Egito...',
    exposition: 'As pragas se intensificam. Com a terceira praga (piolhos), os magos da corte admitem publicamente sua derrota (\'Isto é o dedo de Deus\'). A partir da quarta praga (moscas), Deus estabelece separação evidente, poupando a terra de Gósen.',
    life_application: 'Mesmo em tempos de juízo e convulsão social, Deus faz diferença em favor daqueles que Lhe pertencem, guardando os Seus em refúgio seguro.'
  },

  // Êxodo 9
  {
    book: 'Êxodo',
    chapter: 9,
    section_order: 1,
    section_title: 'Peste nos Rebanhos, Úlceras e a Chuva de Saraiva',
    verse_range: '1-35',
    biblical_text: 'Para isto mesmo te conservei, para mostrar em ti o meu poder e para que o meu nome seja anunciado em toda a terra.',
    exposition: 'A dureza do coração de Faraó se torna pedagógica: Deus demonstra ao mundo que até a rebelião dos tiranos será usada para manifestar a glória do Seu poder e libertar os cativos.',
    life_application: 'Não se impressione com a arrogância dos opressores. O coração endurecido colhe o fruto da própria ruína, enquanto Deus cumpre fielmente a Sua palavra.'
  },

  // Êxodo 10
  {
    book: 'Êxodo',
    chapter: 10,
    section_order: 1,
    section_title: 'Gafanhotos e Trevas Densas: O Colapso dos Falsos Deuses',
    verse_range: '1-29',
    biblical_text: 'Houve trevas espessas em toda a terra do Egito por três dias; não viu um ao outro... mas todos os filhos de Israel tinham luz nas suas habitações.',
    exposition: 'O gafanhoto devora os remanescentes da vegetação, e as trevas densas humilham Rá, o deus sol do Egito. Enquanto o Egito mergulha na escuridão palpável, em Gósen brilha a luz da presença protetora de Deus.',
    life_application: 'Mesmo quando o mundo ao redor mergulhar em confusão e escuridão moral, a casa do crente permanecerá iluminada pela Palavra viva de Deus.'
  },

  // Êxodo 11
  {
    book: 'Êxodo',
    chapter: 11,
    section_order: 1,
    section_title: 'O Anúncio da Décima Praga e o Juízo sobre a Primogenitura',
    verse_range: '1-10',
    biblical_text: 'Assim diz o Senhor: Cerca da meia-noite eu sairei pelo meio do Egito; e todo primogênito na terra do Egito morrerá...',
    exposition: 'O julgamento final é solenemente anunciado. A morte dos primogênitos visa diretamente a linhagem de Faraó e a prepotência dos deuses da terra, preparando a noite definitiva da redenção.',
    life_application: 'A justiça de Deus é inadiável quando todos os apelos de misericórdia são rejeitados. Acolha com reverência os avisos da graça divina.'
  },

  // Êxodo 12
  {
    book: 'Êxodo',
    chapter: 12,
    section_order: 1,
    section_title: 'A Instituição da Páscoa: O Cordeiro sem Defeito e o Sangue nos Umbrais',
    verse_range: '1-28',
    biblical_text: 'O cordeiro será sem defeito, macho de um ano... Tomarão do sangue e pô-lo-ão em ambos os umbrais e na verga da porta... e, vendo eu o sangue, passarei por cima de vós...',
    exposition: 'A Páscoa marca o início do calendário sagrado de Israel. A salvação do destruidor não dependia da moralidade pessoal dos hebreus, mas da fé na proteção providenciada pelo sangue do cordeiro substitutivo aspergido nos umbrais das portas. Essa passagem é a maior tipologia de Cristo, o Cordeiro pascal que tira o pecado do mundo.',
    life_application: 'Nossa salvação e paz não se apoiam em méritos humanos, mas no sangue precioso e perfeito de Cristo Jesus derramado na cruz por nós.'
  },
  {
    book: 'Êxodo',
    chapter: 12,
    section_order: 2,
    section_title: 'O Êxodo à Meia-Noite: O Fim de Quatrocentos Anos de Cativeiro',
    verse_range: '29-51',
    biblical_text: 'Aconteceu, pois, que à meia-noite o Senhor feriu todos os primogênitos na terra do Egito... e os filhos de Israel saíram com mão forte.',
    exposition: 'Depois de quatrocentos e trinta anos, Israel sai em marcha ordenada do Egito, levando ouro, prata e a promessa do retorno à terra de Canaã. A palavra profética dita a Abraão em Gn 15 é rigorosamente cumprida.',
    life_application: 'Deus é rigorosamente pontual no cumprimento de Suas promessas de libertação. Nenhuma escravidão dura para sempre sob o governo do Altíssimo.'
  },

  // Êxodo 13
  {
    book: 'Êxodo',
    chapter: 13,
    section_order: 1,
    section_title: 'A Consagração dos Primogênitos e as Colunas de Nuvem e Fogo',
    verse_range: '1-22',
    biblical_text: 'O Senhor ia adiante deles, de dia numa coluna de nuvem para os guiar pelo caminho, e de noite numa coluna de fogo para os alumiar...',
    exposition: 'Israel consagra todo primogênito como memorial perpétuo da libertação. Moisés cumpre o juramento levando consigo os ossos de José. Deus não guia o povo pela rota mais curta dos filisteus para evitar o desânimo da guerra precoce, mas os acompanha visivelmente dia e noite através das colunas de nuvem e de fogo.',
    life_application: 'Deus conhece as nossas fragilidades e traça o caminho mais seguro para amadurecer a nossa fé. Deixe-se conduzir pela direção fiel do Espírito Santo em cada etapa da jornada.'
  },

  // Êxodo 14
  {
    book: 'Êxodo',
    chapter: 14,
    section_order: 1,
    section_title: 'O Mar Vermelho: Aquietai-vos, Vede o Livramento e Marchai',
    verse_range: '1-31',
    biblical_text: 'Moisés, porém, disse ao povo: Não temais; aquietai-vos e vede o livramento do Senhor... O Senhor pelejará por vós, e vós vos calareis... Dize aos filhos de Israel que marchem.',
    exposition: 'Encurralados entre o mar intransponível e os carros de Faraó, o povo se desespera. A resposta profética estabelece um princípio eterno: aquietar a alma e marchar pela fé. O mar se abre em muralhas de água sob o sopro divino, dando passagem seca a Israel e sepultando os perseguidores.',
    life_application: 'Quando não houver saída visível à sua frente nem como recuar, não desespere: confie e marche em obediência. O Senhor abre caminhos onde não existem estradas.'
  },

  // Êxodo 15
  {
    book: 'Êxodo',
    chapter: 15,
    section_order: 1,
    section_title: 'O Cântico de Triunfo de Moisés e Miriã',
    verse_range: '1-21',
    biblical_text: 'Cantarei ao Senhor, porque gloriosamente triunfou; lançou no mar o cavalo e o seu cavaleiro... O Senhor é a minha força e o meu cântico...',
    exposition: 'Israel celebra a salvação com o primeiro grande cântico lírico das Escrituras. Moisés e Miriã exaltam Javé como guerreiro vitorioso e incomparável em santidade. O louvor consagra a libertação na memória nacional.',
    life_application: 'Celebre intensamente cada vitória concedida por Deus. O cântico de gratidão fortalece a alma para as próximas etapas do deserto.'
  },
  {
    book: 'Êxodo',
    chapter: 15,
    section_order: 2,
    section_title: 'As Águas Amargas de Mara e Javé-Rafa: O Deus que Cura',
    verse_range: '22-27',
    biblical_text: 'Chegaram a Mara, mas não puderam beber das águas de Mara, porque eram amargas... e clamou Moisés ao Senhor, e o Senhor mostrou-lhe uma árvore que lançou nas águas, e as águas se tornaram doces.',
    exposition: 'Três dias após o triunfo no mar, a sede no deserto desperta murmuração. Deus instrui Moisés a lançar um lenho nas águas de Mara, adoçando-as milagrosamente, e se revela como Javé-Rafa ("Eu sou o Senhor que te sara"), conduzindo o povo aos doze mananciais e setenta palmeiras de Elim.',
    life_application: 'Deus tem o poder de adoçar as experiências mais amargas da vida. O lenho da cruz cura a amargura da nossa história e abre caminho para mananciais de restauração.'
  },

  // Êxodo 16
  {
    book: 'Êxodo',
    chapter: 16,
    section_order: 1,
    section_title: 'O Maná do Céu, as Codornizes e a Pedagogia do Shabbat',
    verse_range: '1-36',
    biblical_text: 'Eis que vos farei chover pão dos céus... e chamou a casa de Israel o seu nome maná; e era como semente de coentro, branco, e o seu sabor como bolos de mel.',
    exposition: 'Diante da escassez de alimentos no deserto de Sim, Deus responde à fome com o maná diário e codornizes ao entardecer. A ordem de colher apenas a porção do dia e guardar porção dupla antes do sétimo dia ensina a Israel a disciplina da dependência diária e a santidade do descanso.',
    life_application: 'Aprenda a confiar no pão de cada dia. A ansiedade pelo amanhã é desarmada quando vivemos descansando na provisão contínua do Pai celeste.'
  },

  // Êxodo 17
  {
    book: 'Êxodo',
    chapter: 17,
    section_order: 1,
    section_title: 'A Rocha Ferida em Massá e Meribá',
    verse_range: '1-7',
    biblical_text: 'Disse o Senhor a Moisés... fira a rocha, e sairá dela água, e o povo beberá. E Moisés assim o fez...',
    exposition: 'Em Refidim, a falta de água gera novo contencioso contra Deus. O Senhor ordena que a vara do juízo fira a rocha, e dela brotam águas abundantes. O apóstolo Paulo interpreta séculos depois: "e a pedra era Cristo" (1Co 10:4), ferido uma vez por nós para que o Espírito sacie nossa sede.',
    life_application: 'Quando a sequidão espiritual apertar, volte-se para Cristo, a Rocha eterna ferida na cruz, da qual fluem rios inesgotáveis de graça e refrigério.'
  },
  {
    book: 'Êxodo',
    chapter: 17,
    section_order: 2,
    section_title: 'A Batalha contra Amaleque e o Altar Javé-Nissi',
    verse_range: '8-16',
    biblical_text: 'Sucedia que, quando Moisés levantava a mão, Israel prevalecia... e Arão e Hur sustentavam as suas mãos... e Moisés edificou um altar e chamou o seu nome O Senhor É Minha Bandeira (Javé-Nissi).',
    exposition: 'Amaleque ataca os mais fracos e retardatários de Israel. Josué lidera a batalha física no vale enquanto Moisés intercede no alto da colina, apoiado nos braços leais de Arão e Hur. A vitória revela que a oração intercessória e o combate prático andam de mãos dadas.',
    life_application: 'Nenhum líder triunfa sozinho: precisamos de irmãos leais que sustentem nossos braços nos momentos de exaustão. Deus é a nossa bandeira de vitória em todas as guerras espirituais.'
  },

  // Êxodo 18
  {
    book: 'Êxodo',
    chapter: 18,
    section_order: 1,
    section_title: 'A Visita de Jetro: Sabedoria Administrativa e Delegação Pastoral',
    verse_range: '1-27',
    biblical_text: 'Disse o sogro de Moisés: Não é bom o que fazes... tu desfalecerás... procura entre todo o povo homens capazes, tementes a Deus, homens de verdade que odeiem a avareza, e põe-nos sobre eles por chefes...',
    exposition: 'Jetro se alegra com os feitos de Deus e aconselha com amor e sabedoria prática seu genro sobrecarregado. O sacerdote de Midiã ensina o princípio indispensável da descentralização de poder e da delegação de responsabilidades a líderes com caráter comprovado, aliviando o fardo de Moisés e pacificando o povo.',
    life_application: 'A sobrecarga e a centralização excessiva prejudicam tanto o líder quanto aqueles a quem ele serve. Tenha a humildade de ouvir conselhos sábios, compartilhar autoridade e formar equipes com base no caráter e no temor a Deus.'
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

console.log('\n🎉 Seed de Êxodo 1 a 18 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Êxodo: ${totalExodo.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
