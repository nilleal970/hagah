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

// 2. Conteúdo 100% individualizado para Números capítulos 1 a 18
const numerosPrimeiraMetade: ExpositionSeed[] = [
  // Números 1
  {
    book: 'Números',
    chapter: 1,
    section_order: 1,
    section_title: 'O Primeiro Censo no Sinai: A Organização do Exército da Aliança',
    verse_range: '1-54',
    biblical_text: 'O Senhor ordena a Moisés no deserto do Sinai o levantamento de todos os homens de vinte anos para cima aptos para a guerra, somando 603.550 homens, exceto a tribo de Levi.',
    exposition: 'Deus trata Seu povo com ordem e intencionalidade. A contagem rigorosa de cada tribo demonstra que ninguém é invisível aos olhos do Senhor; cada família tem lugar, responsabilidade e vocação no avanço da comunidade da fé.',
    life_application: 'Deus conhece você pelo nome e tem um papel específico para a sua vida no Seu Reino. Abrace a sua vocação com responsabilidade e espírito de serviço comunitário.'
  },

  // Números 2
  {
    book: 'Números',
    chapter: 2,
    section_order: 1,
    section_title: 'A Disposição do Acampamento: O Santuário no Centro da Vida',
    verse_range: '1-34',
    biblical_text: 'As doze tribos acampam ao redor da Tenda da Congregação segundo seus estandartes nos quatro pontos cardeais, com Judá liderando a marcha a oriente.',
    exposition: 'A estrutura do acampamento com o Tabernáculo no centro geográfico e espiritual de Israel ensina que Deus não pode ser periférico na vida do crente. Toda a rotina, segurança e orientação da marcha giravam em torno da presença divina.',
    life_application: 'Mantenha a presença e os valores de Deus no centro de todas as decisões, finanças e relações da sua família. Uma vida ordenada em Deus gera paz e estabilidade.'
  },

  // Números 3
  {
    book: 'Números',
    chapter: 3,
    section_order: 1,
    section_title: 'A Vocação dos Levitas: Resgate e Substituição dos Primogênitos',
    verse_range: '1-51',
    biblical_text: 'A linhagem de Arão; a escolha dos filhos de Levi (Gérson, Coate e Merari) em substituição a todos os primogênitos de Israel; a contagem dos homens a partir de um mês de idade e o pagamento do resgate excedente.',
    exposition: 'Os levitas pertencem integralmente ao Senhor como penhor de todos os primogênitos libertos na Páscoa egípcia. A separação dos levitas evidencia o princípio da substituição graciosa e a sacralidade do ministério de guarda do santuário.',
    life_application: 'Reconheça que você foi resgatado por Deus a preço precioso para viver em consagração. Sirva ao Senhor com reverência na proteção e cuidado da fé cristã.'
  },

  // Números 4
  {
    book: 'Números',
    chapter: 4,
    section_order: 1,
    section_title: 'O Transporte do Santuário: O Cuidado com as Peças Sagradas',
    verse_range: '1-49',
    biblical_text: 'As atribuições dos coatitas, gersonitas e meraritas de trinta a cinquenta anos no desmonte, cobertura cuidadosa com peles e transporte das mobílias sagradas, advertindo que tocar no sagrado traria morte.',
    exposition: 'As coisas santas de Deus exigem respeito e protocolo espiritual rigoroso. Cada família levítica tinha tarefas bem definidas, desde a Arca coberta até as estacas e cordas da tenda, ensinando que na obra do Senhor nenhuma função é insignificante.',
    life_application: 'Trate as responsabilidades espirituais com sobriedade e diligência. Não importa se sua tarefa é visível ou oculta nos bastidores, execute-a com fidelidade inegociável.'
  },

  // Números 5
  {
    book: 'Números',
    chapter: 5,
    section_order: 1,
    section_title: 'A Pureza Comunitária, a Confissão e a Restituição com Acréscimo',
    verse_range: '1-31',
    biblical_text: 'A saída de pessoas cerimonialmente impuras do acampamento; o mandamento de confessar as faltas e restituir o prejuízo financeiro integral acrescido de 20%; e a lei sobre o ciúme conjugal.',
    exposition: 'A presença santa de Deus no arraial exige integridade ética entre os cidadãos. Não há reconciliação espiritual verdadeira sem reparação dos danos práticos causados ao semelhante, sublinhando o valor inegociável da confiança mútua.',
    life_application: 'Pratique a honestidade e a reparação prática de erros cometidos contra o próximo. Não deixe mágoas ou suspeitas corroerem a pureza e a paz do seu lar.'
  },

  // Números 6
  {
    book: 'Números',
    chapter: 6,
    section_order: 1,
    section_title: 'O Voto de Nazireu e a Sublime Bênção Araônica',
    verse_range: '1-27',
    biblical_text: 'As regras de consagração voluntária do homem ou mulher que faz voto de nazireu (abstenção do fruto da videira, navalha no cabelo e luto por mortos) e a bênção perpétua: \'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti...\'.',
    exposition: 'O voto de nazireu abria a possibilidade de qualquer cidadão viver um nível de consagração singular a Deus. O capítulo culmina na sublime Bênção Araônica, declarando que o alvo de Deus para o Seu povo é derramar graça, resplandecer Sua face e conceder a paz plena (Shalom).',
    life_application: 'Viva com coração consagrado mesmo em meio a uma sociedade secularizada. Descanse debaixo da bênção e da paz que procedem da comunhão contínua com Deus.'
  },

  // Números 7
  {
    book: 'Números',
    chapter: 7,
    section_order: 1,
    section_title: 'A Generosidade dos Príncipes: Ofertas Iguais para o Altar',
    verse_range: '1-89',
    biblical_text: 'Os líderes das doze tribos apresentam carretas para os levitas e dedicam ofertas de prata, ouro, incenso e animais durante doze dias sucessivos; Moisés ouve a voz de Deus falando de cima do propiciatório.',
    exposition: 'Cada tribo traz exatamente a mesma oferta solene, demonstrando unidade, equidade e valor compartilhado no culto divino. A Escritura registra pacientemente os nomes e dádivas de cada líder, mostrando que Deus nota e valoriza individualmente cada oferta de amor.',
    life_application: 'Deus vê e recompensa a fidelidade e generosidade do seu coração. Contribua com alegria e constância para o avanço dos propósitos divinos.'
  },

  // Números 8
  {
    book: 'Números',
    chapter: 8,
    section_order: 1,
    section_title: 'A Luz do Candelabro e a Purificação dos Levitas',
    verse_range: '1-26',
    biblical_text: 'Arão acende as sete lâmpadas para que iluminem em frente do candelabro de ouro batido; os levitas são purificados com água, raspam a carne, lavam suas roupas e são oferecidos como oferta movida perante o Senhor.',
    exposition: 'A lâmpada devia iluminar continuamente a mesa dos pães, lembrando a luz divina que guia Israel. Os levitas são apresentados como dádiva viva do povo a Deus e de Deus ao povo para servir ao santuário sem causar tropeço à congregação.',
    life_application: 'Deixe a luz de Deus clarear suas intenções e caminhos. Apresente-se limpo e purificado para servir com humildade e excelência ao Senhor.'
  },

  // Números 9
  {
    book: 'Números',
    chapter: 9,
    section_order: 1,
    section_title: 'A Segunda Páscoa e a Nuvem que Guia o Caminho',
    verse_range: '1-23',
    biblical_text: 'A celebração da Páscoa no deserto com provisão especial para os que estavam impuros ou em viagem; a nuvem cobre o Tabernáculo de dia e aparenta fogo à noite: ao comando da nuvem o povo partia ou descansava.',
    exposition: 'A misericórdia de Deus institui a segunda chance da Páscoa suplementar para ninguém ficar excluído da aliança. O ritmo de marcha de Israel ensinava total dependência da presença visível de Deus: quer ficasse dias ou meses, o povo só se movia com a nuvem.',
    life_application: 'Aprenda a sincronizar a sua vida com o ritmo do Espírito Santo. Não se precipite antes da hora nem permaneça estagnado quando a voz de Deus ordenar avançar.'
  },

  // Números 10
  {
    book: 'Números',
    chapter: 10,
    section_order: 1,
    section_title: 'As Trombetas de Prata e a Partida do Sinai para o Deserto',
    verse_range: '1-36',
    biblical_text: 'A confecção de duas trombetas de prata batida para convocar a congregação e soar o alarme na guerra; a nuvem se ergue e Israel parte ordenadamente do monte Sinai; a oração de partida: \'Levanta-te, Senhor, e dissipados sejam os teus inimigos\'.',
    exposition: 'Os toques das trombetas comunicavam com clareza aos ouvidos de centenas de milhares o comando de reunião ou marcha. A saída solene do Sinai conclui um ano de acampamento e aprendizado da Lei, iniciando o avanço rumo à promessa.',
    life_application: 'Tenha clareza e discernimento para ouvir a voz de Deus nas horas de alerta e de batalha espiritual. Avance sob a oração de que o Senhor dissipe todas as forças do mal diante de você.'
  },

  // Números 11
  {
    book: 'Números',
    chapter: 11,
    section_order: 1,
    section_title: 'O Fogo de Taberá, as Queixas em Quibrote-Hataavá e os 70 Anciãos',
    verse_range: '1-35',
    biblical_text: 'O povo murmura de suas queixas e o fogo de Deus queima na extremidade do arraial; a multidão despreza o maná chorando por carne; Deus concede o Espírito que estava sobre Moisés a setenta anciãos e envia bandos de codornizes acompanhados de juízo mortal.',
    exposition: 'O descontentamento com a provisão simples de Deus (o maná) corrompe o coração e atrai o juízo da concupiscência. O compartilhamento do Espírito com os anciãos alivia a solidão de Moisés, culminando em seu desejo profético: \'Quem dera todo o povo fosse profeta\'.',
    life_application: 'A insatisfação crônica e a ingratidão cegam a alma para os milagres cotidianos. Cultive um coração grato pelo sustento diário e aprenda a compartilhar fardos ministeriais.'
  },

  // Números 12
  {
    book: 'Números',
    chapter: 12,
    section_order: 1,
    section_title: 'A Crítica de Miriã e Arão e a Mansidão Provada de Moisés',
    verse_range: '1-16',
    biblical_text: 'Miriã e Arão murmuram contra a esposa cuxita de Moisés e desafiam sua exclusividade profética; Deus desce na coluna de nuvem e vindica Seu servo como o mais manso da terra; Miriã é ferida de lepra e curada após intercessão amorosa de Moisés.',
    exposition: 'A inveja e a disputa por protagonismo surgem até mesmo nos círculos de intimidade familiar. A mansidão de Moisés manifesta-se em não revidar aos ataques, deixando a defesa da sua honra nas mãos do Senhor e orando com amor pela cura de quem o criticou.',
    life_application: 'Não gaste energia defendendo-se de calúnias com amargura ou agressividade. Seja manso de coração, confie na vindicação de Deus e ore por aqueles que o perseguem.'
  },

  // Números 13
  {
    book: 'Números',
    chapter: 13,
    section_order: 1,
    section_title: 'A Missão dos Doze Espias: A Terra da Promessa e os Olhos do Medo',
    verse_range: '1-33',
    biblical_text: 'Doze príncipes espiam Canaã por quarenta dias e trazem frutos abundantes de Escol; dez afirmam que a terra é formidável, mas traz gigantes inexpugnáveis, sentindo-se gafanhotos; Calebe e Josué incentivam a subida imediata.',
    exposition: 'A realidade de Canaã é interpretada sob duas óticas opostas: a lente da incredulidade, que magnifica os problemas e diminui o valor próprio (\'éramos como gafanhotos\'), e a lente da fé de Calebe, que fixa os olhos na grandeza e fidelidade das promessas divinas.',
    life_application: 'Não avalie suas lutas pelo tamanho dos obstáculos ou pela fragilidade das suas forças. Veja as circunstâncias pelos olhos da fé e confie no poder de Deus para conduzir à vitória.'
  },

  // Números 14
  {
    book: 'Números',
    chapter: 14,
    section_order: 1,
    section_title: 'A Rebelião de Cades-Barneia e a Sentença dos Quarenta Anos',
    verse_range: '1-45',
    biblical_text: 'Israel chora à noite, propõe eleger um capitão para voltar ao Egito e tenta apedrejar Josué e Calebe; Moisés intercede invocando a misericórdia de Deus; a nação é perdoada da extinção imediata, mas condenada a vagar quarenta anos no deserto até perecer a geração incrédula.',
    exposition: 'O medo deliberado e a rejeição da terra prometida constituem desconfiança frontal contra o caráter de Deus. A intercessão de Moisés poupa o povo da destruição total, revelando a tensão entre a justiça santa e a paciência redentora da aliança.',
    life_application: 'A incredulidade cobra um preço amargo e rouba anos de paz e maturidade espiritual. Abrace as promessas de Deus sem hesitar e avance com convicção.'
  },

  // Números 15
  {
    book: 'Números',
    chapter: 15,
    section_order: 1,
    section_title: 'A Esperança Renovada na Terra e as Franjas de Memória nas Vestes',
    verse_range: '1-41',
    biblical_text: 'Imediatamente após a sentença de quarenta anos no deserto, Deus volta a falar: \'Quando entrardes na terra...\'; instruções sobre libações, pecados por ignorância versus pecados deliberados, e a ordem de colocar borlas azuis nas bordas das roupas.',
    exposition: 'A pedagogia da graça brilha com força: o deserto durará quatro décadas, mas a promessa da posse da terra continua irrevogável para a geração seguinte. As franjas com cordão azul nos vestidos serviam de lembrete visual perpétuo para cumprir os mandamentos sagrados.',
    life_application: 'Mesmo em tempos de disciplina e espera prolongada, os planos de Deus para a sua vida não foram cancelados. Crie hábitos e lembretes visíveis na sua rotina para manter-se leal à Palavra.'
  },

  // Números 16
  {
    book: 'Números',
    chapter: 16,
    section_order: 1,
    section_title: 'A Conspiração de Corá, Datã e Abirão: O Juízo da Presunção',
    verse_range: '1-50',
    biblical_text: 'Corá e 250 líderes da congregação desafiam a autoridade de Moisés e o sacerdócio de Arão com discurso demagógico; a terra abre sua boca e traga os conspiradores, enquanto fogo consome os que ofereciam incenso; Arão corre com o incensário entre os vivos e os mortos cessando a praga.',
    exposition: 'A rebelião de Corá mascarava ambição pessoal sob aparência de defesa democrática de santidade de todo o povo. A resposta divina confirma solenemente a mediação escolhida; a imagem de Arão correndo com o incenso em meio à peste prefigura Cristo intercedendo pelo mundo pecador.',
    life_application: 'Fuja do espírito faccioso, da inveja ministerial e da presunção de querer usurpar papéis que Deus não lhe confiou. Respeite os líderes legítimos e cultive espírito pacificador.'
  },

  // Números 17
  {
    book: 'Números',
    chapter: 17,
    section_order: 1,
    section_title: 'A Vara de Arão que Floresce: A Vida que Brota da Eleição Divina',
    verse_range: '1-13',
    biblical_text: 'Doze varas das casas paternas são postas na Tenda da Congregação perante o testemunho; na manhã seguinte, a vara de Arão pela tribo de Levi brota, produz botões, flores e amêndoas maduras, sendo guardada na arca como sinal perpétuo.',
    exposition: 'Deus encerra as murmurações contra o sacerdócio com um milagre de ressurreição. Um cajado seco de madeira morta florescendo e dando frutos demonstra que a autoridade dada por Deus não provém de imposição política, mas de vida sobrenatural gerada pelo Espírito.',
    life_application: 'A verdadeira vocação divina comprova-se pelos frutos de vida, paciência e maturidade gerados no coração. Não force o reconhecimento humano; deixe Deus fazer brotar os frutos da sua dedicação.'
  },

  // Números 18
  {
    book: 'Números',
    chapter: 18,
    section_order: 1,
    section_title: 'A Responsabilidade Sacerdotal e o Sustento Digno dos Levitas',
    verse_range: '1-32',
    biblical_text: 'O encargo e a responsabilidade de Arão e seus filhos sobre o santuário para que não caia ira sobre Israel; a instituição dos dízimos das colheitas de Israel dados aos levitas como herança pelo seu ministério, e o dever dos levitas de também dizimar do dízimo ao Senhor.',
    exposition: 'Privilégio ministerial caminha acompanhado de responsabilidade severa. Como os levitas não possuíam porção territorial de terra, Deus mesmo era a sua herança, estipulando um sistema equilibrado e justo de sustento por meio das ofertas sagradas do povo.',
    life_application: 'Honre e sustente com generosidade aqueles que cuidam do ensino e do pastoreio da sua comunidade de fé. Todos os servos de Deus, por sua vez, devem administrar com santidade os recursos do Reino.'
  }
];

// 3. Atualizar em transação os capítulos 1 a 18 de Números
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

const runUpdate = db.transaction(() => {
  for (const item of numerosPrimeiraMetade) {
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
      console.log(`🔄 Atualizado: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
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
      console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

runUpdate();

const totalNumeros = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Números') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Números') as { chapter: number }[];

console.log('\n🎉 Calibração de Números 1 a 18 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Números: ${totalNumeros.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Números: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
