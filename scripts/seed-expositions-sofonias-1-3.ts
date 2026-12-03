import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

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

const sofoniasData: ExpositionSeed[] = [
  {
    book: 'Sofonias',
    chapter: 1,
    section_order: 1,
    section_title: 'A Desolação Cósmica e o Grande Dia do Senhor: A Purgação da Idolatria e a Urgência do Juízo',
    verse_range: '1-18',
    biblical_text: 'Palavra do Senhor dirigida a Sofonias, filho de Cusi, filho de Gedalias, filho de Amarias, filho de Ezequias, nos dias de Josias, rei de Judá; o Senhor proclama que consumirá inteiramente todas as coisas sobre a face da terra: homens, animais, aves dos céus e peixes do mar, juntamente com os tropeços dos ímpios; estenderá a mão contra Judá e Jerusalém para exterminar o remanescente de Baal, os nomes dos sacerdotes idólatras, os que adoram o exército dos céus sobre os terraços, os que juram pelo Senhor e simultaneamente juram por Moloque, e os que recuam de seguir a Deus sem O buscar; ordena silêncio perante o Senhor Deus, pois o Seu dia está próximo e preparou um sacrifício consagrando os Seus convidados; punirá os príncipes, os filhos do rei e os vestidos com trajes estrangeiros, bem como os que saltam sobre o limiar acumulando violência e engano na casa de seus senhores; naquele dia haverá grito de socorro desde a Porta dos Peixes, uivo na cidade baixa e grande estrondo nas colinas; os moradores do Mactés chorarão porque o povo comerciante foi silenciado; com lanternas Deus esquadrinhará Jerusalém para punir os homens estagnados sobre a borra do vinho que dizem presunçosamente: \'O Senhor não faz bem nem faz mal\'; suas riquezas serão saqueadas e suas casas assoladas: construirão sem habitar e plantarão vinhas sem provar o vinho; proclama a solenidade iminente: \'O grande dia do Senhor está perto, sim, está perto, e se apressa grandemente; a voz do dia do Senhor é amarga; ali clama até o valente\'; dia de indignação, angústia, aflição, desolação, escuridão, nuvens e densas trevas; dia de trombeta militar contra as cidades fortificadas; os homens andarão como cegos por terem pecado contra o Senhor; nem a sua prata nem o seu ouro os poderão livrar no dia da ira do Senhor, cujo fogo de zelo consumirá a terra inteira em repentina destruição.',
    exposition: 'Sofonias 1 formula o prelúdio do colapso pactual através de uma dramática desconstrução ecológica cósmica que reverte a ordem da criação de Gênesis. A denúncia da apostasia sincrética desmonta a conciliação ilícita entre o culto de Javé e o mimetismo cananeu e astral; o clássico conceito do Yom Yahweh (o Grande Dia do Senhor) desfaz a presunção da apatia deísta dos acomodados (\'Deus não faz bem nem mal\'), demonstrando que a neutralidade moral e a soberba materialista são consumidas pela santidade ciumenta do Criador.',
    life_application: 'Não viva com apatia moral ou indiferença espiritual, presumindo que suas ações diárias passam despercebidas ou não geram consequências sérias. Rejeite duplicidades e apegos vazios, buscando uma vida limpa, consciente e comprometida com a verdade, sabendo que as seguranças materiais não substituem a integridade perante Deus.'
  },
  {
    book: 'Sofonias',
    chapter: 2,
    section_order: 1,
    section_title: 'O Chamado à Mansidão e o Juízo das Nações Orgulhosas: O Refúgio dos Humildes e a Ruína de Nínive',
    verse_range: '1-15',
    biblical_text: 'Convocação urgente à congregação da nação desprovida de pudor antes que o decreto produza efeito e o dia passe como a palha, antes que venha sobre eles o ardor da ira divina; o profeta formula a clássica exortação de esperança ética: \'Buscai o Senhor, vós todos os mansos da terra, que pondes em execução o seu juízo; buscai a justiça, buscai a mansidão; porventura sereis escondidos no dia da ira do Senhor\'; em seguida, os oráculos recaem sobre as nações vizinhas: Gaza será abandonada, Ascalom desolada, Asdode expulsa ao meio-dia e Ecrom desarraigada; ai dos habitantes da costa do mar, a nação dos quereteus: Canaã, terra dos filisteus, será despovoada e sua costa marítima transformada em pastagens com cabanas de pastores e currais de rebanhos, pertencendo a terra ao remanescente da casa de Judá que ali apascentará e ao entardecer repousará nas casas de Ascalom, pois o Senhor os visitará restaurando a sua sorte; Deus ouviu o escárnio arrogante de Moabe e as injúrias dos filhos de Amom contra o Seu povo para se engrandecerem contra as suas fronteiras; jura por Sua vida que Moabe será como Sodoma e Amom como Gomorra, campo de urtigas, poços de sal e desolação perpétua como retribuição à sua soberba desmedida; o Senhor será terrível contra eles, aniquilando os deuses da terra para que todas as ilhas das nações O adorem; também os etíopes serão mortos pela espada; o Senhor estenderá a Sua mão contra o norte destruindo a Assíria e fazendo de Nínive uma desolação árida como o deserto, no meio da qual deitar-se-ão rebanhos e feras, pousando o pelicano e o ouriço nos seus capitéis caídos com a desolação no limiar; esta é a cidade exultante que habitava despreocupada dizendo no íntimo: \'Eu sou, e não há outra além de mim\'; como se tornou em desolação e covil de feras, de modo que todo aquele que passar por ela assobiará com desprezo e meneará a mão.',
    exposition: 'O capítulo 2 articula a teologia do refúgio do remanescente (os \'anavim — os humildes e mansos da terra) em contraposição direta à hybris imperialista das nações. A busca ativa pela justiça e pela mansidão ética surge como único portal de preservação histórica; a sentença contra Nínive e os povos circunvizinhos desconstrói a soberba blasfema da autodeificação (\'Eu sou, e não há outra\'), revelando que o colapso dos impérios predatórios pavimenta a terra para o pastoreio sereno dos justos.',
    life_application: 'Cultive a mansidão, a modéstia e a busca diária pela justiça em seus relacionamentos, fugindo de atitudes soberbas e arrogantes. Entenda que a força verdadeira não reside na imposição arrogante sobre os outros, mas na humildade de espírito, que encontra acolhimento, paz e verdadeira proteção perante a sabedoria divina.'
  },
  {
    book: 'Sofonias',
    chapter: 3,
    section_order: 1,
    section_title: 'O Ai sobre a Cidade Opressora e a Cantata da Redenção: O Remanescente Purificado e a Alegria Divina em Sião',
    verse_range: '1-20',
    biblical_text: 'Sentença de ais contra a cidade rebelde, manchada e opressora que não ouviu a voz de correção nem confiou no Senhor, não se aproximando do seu Deus; seus príncipes no meio dela são leões rugidores, seus juízes lobos do entardecer que nada deixam para a manhã seguinte, seus profetas homens levianos e infiéis, e seus sacerdotes profanam o santuário violando a lei; contudo, o Senhor no meio dela é justo e não comete iniquidade: a cada manhã traz o Seu juízo à luz sem falhar, embora o perverso não conheça a vergonha; Deus exterminou nações e desolou suas fortalezas esperando que a cidade O temesse e aceitasse a disciplina para que sua morada não fosse destruída, mas levantaram-se cedo corrompendo todas as suas práticas; por isso o Senhor manda esperar pelo dia em que Se levantará para o despojo, congregando reinos para derramar a Sua indignação; em seguida, desdobra a promessa escatológica da graça: \'Pois então darei lábios puros aos povos, para que todos invoquem o nome do Senhor e o sirvam de comum acordo\'; de além dos rios da Etiópia Seus suplicantes Lhe trarão ofertas; Deus extirpará do meio de Sião os que se alegram soberbamente em sua altivez para que não mais se ensoberbeçam no monte santo; preservará no meio do povo \'um remanescente humilde e pobre, que confiará no nome do Senhor\'; esses não praticarão a iniquidade, não proferirão mentiras e em suas bocas não se achará língua enganosa, apascentando e repousando sem que ninguém os amedronte; o livro conclui com a triunfal cantata de júbilo: \'Canta alegremente, ó filha de Sião; rejubila, ó Israel; alegra-te e exulta de todo o coração, ó filha de Jerusalém!\'; o Senhor afastou as tuas sentenças e expulsou o teu inimigo; o Rei de Israel, o Senhor, está no meio de ti e não temerás mais mal algum; sela com a declaração mais comovente do afeto divino: \'O Senhor teu Deus está no meio de ti, poderoso para salvar; ele se deleitará em ti com alegria; renovar-te-á no seu amor, regozijar-se-á sobre ti com júbilo\'; recolherá os aflitos pelas festas solenes, salvará a ovelha que coxeia e trará os dispersos de volta, tornando o Seu povo em louvor e renome em toda a terra.',
    exposition: 'Sofonias 3 encerra o livro unindo a crítica implacável da corrupção corporativa de Jerusalém ao poema lírico mais radiante de toda a apocalíptica veterotestamentária. A transformação dos lábios pagãos para uma liturgia universal concertada antecipa a queda das barreiras étnicas; a caracterização dos redimidos como comunidade humilde despojada de engano estabelece o padrão ético messiânico, culminando na sublime revelação de Deus não apenas como guerreiro vitorioso, mas como amante celestial que descansa no Seu amor e canta em júbilo extasiado sobre os Seus filhos resgatados.',
    life_application: 'Viva com honestidade e retidão de coração, banindo a falsidade, o engano e a arrogância de sua conduta e comunicação diária. Alegre-se na certeza do amor acolhedor de Deus que perdoa o passado, renova as suas forças e Se alegra em ver a sua vida florescer em paz, integridade e dignidade.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Sofonias 1-3...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'sofonias' OR 
      book = 'Sofonias'
    ) AND chapter = ?
  `);

  const insertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book,
      chapter,
      section_order,
      section_title,
      verse_range,
      biblical_text,
      exposition,
      life_application
    ) VALUES (
      @book,
      @chapter,
      @section_order,
      @section_title,
      @verse_range,
      @biblical_text,
      @exposition,
      @life_application
    )
  `);

  const runTransaction = db.transaction((data: ExpositionSeed[]) => {
    const chapters = [...new Set(data.map(d => d.chapter))];
    for (const chap of chapters) {
      deleteStmt.run(chap);
    }

    for (const row of data) {
      insertStmt.run(row);
      console.log(`✓ Inserido ${row.book} ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(sofoniasData);
  console.log(`Concluído com sucesso! ${sofoniasData.length} seções inseridas.`);
}

seed();
