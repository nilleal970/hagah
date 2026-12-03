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
    chapter: 16,
    section_order: 1,
    section_title: 'A Herança Formosa: O Cálice Transbordante e o Redentor que Não Vê Corrupção',
    verse_range: '1-11',
    biblical_text: 'Davi declara refúgio exclusivo no Criador e rejeita sacrifícios a outros deuses; celebra que o Senhor é a porção da sua herança e do seu cálice, afirmando que as linhas da sua sorte caíram em lugares amenos; com Deus à sua direita jamais será abalado; alegra-se no íntimo e descansa o corpo na certeza de que a sua alma não ficará sepultada no abismo, nem o Santo verá corrupção, contemplando delícias perpétuas na presença divina.',
    exposition: 'O Salmo 16 é um poema de consagração e um dos pilares messiânicos citados pelos apóstolos em Atos para comprovar a ressurreição corpórea. A plenitude da alegria do fiel nasce da comunhão contínua com Deus, transcendendo a finitude da morte através da esperança viva da imortalidade concedida por graça.',
    life_application: 'Faça do Senhor a sua porção primordial acima de conquistas ou heranças terrenas. Descanse na promessa da vida eterna e encontre estabilidade diária sabendo que os seus passos são guardados pelo Pai.',
  },
  {
    book: 'Salmos',
    chapter: 17,
    section_order: 1,
    section_title: 'A Oração por Justiça: A Sombra das Asas e o Despertar na Semelhança Divina',
    verse_range: '1-15',
    biblical_text: 'Davi pede que Deus atenda à sua causa justa proferida por lábios sinceros; convida o Senhor a provar o seu coração durante a noite; clama por socorro contra adversários mortais arrogantes como leões famintos; suplica para ser guardado como a menina dos olhos e escondido sob a sombra das asas divinas; encerra declarando que, ao contrário dos ímpios que se saciam com bens transitórios, ele contemplará a face divina em retidão e saciar-se-á ao despertar na semelhança do Criador.',
    exposition: 'O salmista expressa a pureza de consciência e a proteção maternal acolhedora de Deus. A antítese entre a ambição terrena dos opressores e o anseio espiritual de Davi aponta para a visão beatífica: a maior satisfação humana consiste na comunhão eterna com a santidade do Senhor.',
    life_application: 'Não procure saciar a sua alma com honras ou recursos passageiros deste mundo. Mantenha as suas atitudes retas e busque como alvo supremo viver em comunhão com Deus, sendo transformado à Sua imagem.',
  },
  {
    book: 'Salmos',
    chapter: 18,
    section_order: 1,
    section_title: 'O Cântico do Triunfo Real: A Teofania dos Céus Abertos e o Rochedo Inabalável',
    verse_range: '1-50',
    biblical_text: 'Davi entoa louvores no dia em que foi liberto das mãos de Saul e dos inimigos, declarando que ama o Senhor, sua fortaleza, rocha e escudo; perante os laços da morte clama e Deus ouve no Seu templo; descreve a majestosa descida do Criador entre fumo, relâmpagos e nuvens densas para resgatá-lo das águas profundas; Deus retribui a sua integridade, treina suas mãos para o combate e concede-lhe vitórias sobre nações distantes.',
    exposition: 'O Salmo 18 é uma ode litúrgica à libertação que une teofania cósmica à experiência militar do rei ungido. A descida de Deus em socorro do aflito ilustra a prontidão do Soberano universal em mover céus e terra para honrar o Seu pacto e amparar o necessitado que nEle confia.',
    life_application: 'Reconheça a fidelidade de Deus em cada livramento da sua história pessoal. Agradeça ao Senhor pelas forças concedidas para superar batalhas difíceis e proclame a grandeza da Sua proteção protetora.',
  },
  {
    book: 'Salmos',
    chapter: 19,
    section_order: 1,
    section_title: 'A Dupla Revelação: A Voz Silenciosa do Cosmos e a Perfeição Restauradora da Lei',
    verse_range: '1-14',
    biblical_text: 'O poema contempla os céus que manifestam a glória de Deus e o firmamento que proclama Suas obras sem emitir palavras audíveis, com o sol percorrendo sua órbita como noivo radiante; em seguida exalta a Palavra divina: a Lei perfeita que restaura a alma, o testemunho fiel que dá sabedoria aos simples, os preceitos retos que alegram o coração e os mandamentos puros que iluminam os olhos, mais preciosos do que muito ouro; encerra pedindo que palavras e pensamentos sejam agradáveis a Deus.',
    exposition: 'O Salmo 19 articula com harmonia a revelação geral e a revelação especial: a primeira atesta a grandeza do Criador através da majestade cósmica, enquanto a segunda expõe o Seu caráter moral redentor através da Escritura. O impacto da Lei descrita não é de condenação mecânica, mas de revigoramento interior, doçura espiritual e discernimento ético.',
    life_application: 'Deixe que a Palavra de Deus ilumine os seus passos e purifique os seus desejos íntimos. Valorize o ensino das Escrituras mais do que qualquer ganho financeiro e ore para que as suas palavras e intenções honrem ao Criador.',
  },
  {
    book: 'Salmos',
    chapter: 20,
    section_order: 1,
    section_title: 'A Liturgia da Batalha: A Resposta no Dia da Angústia e a Confiança Além dos Carros de Guerra',
    verse_range: '1-9',
    biblical_text: 'A assembleia intercede pelo monarca antes do combate, rogando que o Senhor o defenda no dia da adversidade a partir do santuário e lembre de todas as suas ofertas; declara confiança de que Deus salvará o Seu ungido dos céus santos com a força da Sua destra; proclama o célebre contraste: \'Alguns confiam em carros e outros em cavalos, mas nós faremos menção do nome do Senhor nosso Deus\'; os soberbos vacilam, enquanto os fiéis permanecem firmes.',
    exposition: 'O Salmo 20 é uma liturgia comunitária pré-batalha que desconstrói a idolatria da força bélica. A verdadeira vitória não reside nos armamentos visíveis ou alianças de cavalaria, mas na bênção procedente do santuário e na invocação fiel do nome revelado de Javé.',
    life_application: 'Não apoie a sua segurança primária em recursos materiais, conexões humanas ou estratégias passageiras. Coloque a sua esperança no nome do Senhor, mantendo-se firme e sereno diante de qualquer adversidade.',
  },
  {
    book: 'Salmos',
    chapter: 21,
    section_order: 1,
    section_title: 'A Coroa de Ouro Fino: A Alegria na Salvação e o Juízo contra os Rebeldes',
    verse_range: '1-13',
    biblical_text: 'O hino celebra a gratidão da congregação pelo rei atendido em suas petições; Deus concedeu-lhe dias prolongados e cingiu a sua cabeça com uma coroa de ouro puro; sua honra repousa na misericórdia do Altíssimo, que não permite vacilos; a destra divina alcançará os adversários maliciosos, consumindo suas tramas destrutivas e extinguindo sua linhagem; encerra com louvor à força soberana do Senhor.',
    exposition: 'Paralelo antitético ao Salmo 20, o Salmo 21 constitui uma celebração eucarística de pós-batalha: o monarca reconhece que a estabilidade e dignidade do trono emanam exclusivamente do favor divino, e não de méritos próprios. A proteção garantida ao rei prenuncia a soberania invencível do Reino messiânico.',
    life_application: 'Seja grato por cada conquista, livramento e avanço concedido na sua vida. Dê toda a honra a Deus pelas portas que se abriram e viva com humildade, sabendo que a sustentação dos seus dias procede do Senhor.',
  },
  {
    book: 'Salmos',
    chapter: 22,
    section_order: 1,
    section_title: 'O Drama da Cruz e o Banquete Universal: Do Abandono Doloroso ao Louvor de Todas as Nações',
    verse_range: '1-31',
    biblical_text: 'Davi clama pelo motivo de se ver desamparado perante o silêncio de Deus enquanto os antepassados foram salvos; lamenta ser tratado como verme e escarnecido pelos transeuntes; relata ossos desconjuntados, coração derretido como cera, mãos e pés traspassados e vestes repartidas por sortes entre adversários; no auge da agonia, o clamor converte-se em louvor solene na congregação: proclama que todas as nações se lembrarão e se converterão, e gerações futuras ouvirão falar da justiça consumada.',
    exposition: 'O Salmo 22 é a obra-prima profética da Paixão e Glória do Messias no Saltério. A transição radical do sofrimento expiatório para a aclamação universal antecipa a morte e vitória de Cristo, demonstrando que a angústia vicária do Justo deságua na inclusão de todos os povos no banquete eterno da graça.',
    life_application: 'Aproxime-se da cruz de Cristo com profunda gratidão e reverência. Mesmo quando se sentir cercado de incompreensões ou aflições profundas, lembre-se de que a dor presente dará lugar ao triunfo definitivo preparado pelo Senhor.',
  },
  {
    book: 'Salmos',
    chapter: 23,
    section_order: 1,
    section_title: 'O Bom Pastor e a Mesa do Banquete: O Conforto do Bordão e a Habitação Eterna',
    verse_range: '1-6',
    biblical_text: 'Davi canta a proteção de Deus afirmando que nada lhe faltará; o Pastor o conduz a pastos verdejantes e águas tranquilas, restaurando a alma e guiando por veredas justas; mesmo atravessando o vale da sombra da morte, não teme mal algum porque a vara e o cajado divinos trazem consolo; Deus prepara uma mesa perante os adversários, unge a cabeça com óleo e faz transbordar o cálice; bondade e misericórdia o acompanharão todos os dias, e habitará na Casa do Senhor para sempre.',
    exposition: 'O Salmo 23 une a metáfora pastoral à hospitalidade régia oriental: Deus não apenas guarda o rebanho com autoridade protetora nas gargantas escuras, mas atua como anfitrião nobre que concede honra, abundância e comunhão perene ao peregrino. A certeza da habitação perpétua no santuário coroa a segurança da aliança.',
    life_application: 'Confie plenamente nos cuidados e na provisão diária de Deus. Não tema tempos difíceis ou vales escuros; descanse na presença compassiva do Senhor, que guia seus passos e supre as suas necessidades.',
  },
  {
    book: 'Salmos',
    chapter: 24,
    section_order: 1,
    section_title: 'A Entrada do Rei da Glória: As Mãos Limpas, o Monte Santo e as Portas Eternas Levantadas',
    verse_range: '1-10',
    biblical_text: 'O poema proclama que ao Senhor pertence a terra e tudo o que nela habita, pois a fundou sobre os mares; indaga quem subirá ao monte santo e responderá em Seu tabernáculo: aquele que possui mãos limpas, coração puro e não entrega a alma à falsidade; tal homem recebe bênção e justiça; diante das muralhas, a liturgia comanda que as portas eternas se abram para que entre o Rei da Glória, identificado como o Senhor forte e poderoso nas batalhas.',
    exposition: 'Composto provavelmente para a trasladação da Arca da Aliança para Jerusalém, o Salmo 24 conjuga soberania cósmica, qualificação ética de ingresso ao culto e aclamação triunfal do soberano divino. As \'portas eternas\' que se elevam apontam para a ascensão vitoriosa do Messias triunfante sobre a morte e o mal.',
    life_application: 'Zele pela pureza do seu coração e pela honestidade das suas atitudes no dia a dia. Abra as portas da sua vida, projetos e pensamentos para que o Senhor da Glória reine com plena autoridade em tudo o que você fizer.',
  },
  {
    book: 'Salmos',
    chapter: 25,
    section_order: 1,
    section_title: 'A Oração Acróstica por Orientação: A Confissão dos Pecados da Mocidade e a Intimidade da Aliança',
    verse_range: '1-22',
    biblical_text: 'Em estrutura alfabética acróstica, Davi ergue a sua alma a Deus pedindo que não seja envergonhado; suplica que o Senhor lhe mostre Seus caminhos e o instrua na verdade; implora que não Se lembre dos pecados da mocidade, mas use de compaixão; declara que a intimidade do Senhor é para os que O temem, a quem revela o Seu pacto; pede libertação das angústias do coração e resgate integral para o povo.',
    exposition: 'O Salmo 25 aborda a espiritualidade da orientação ética e do perdão restaurador. A declaração de que o segredo e a comunhão íntima de Javé pertencem aos que O temem revela que o discernimento da vontade divina não é técnica intelectual, mas fruto de um relacionamento humilde e reverente de obediência prática.',
    life_application: 'Peça continuamente discernimento a Deus para tomar decisões sábias em sua jornada. Cultive um coração humilde e sensível ao perdão divino, buscando a intimidade com o Senhor através de uma vida de oração e integridade.',
  },
  {
    book: 'Salmos',
    chapter: 26,
    section_order: 1,
    section_title: 'A Vindicação da Integridade: O Amor pelo Santuário e as Mãos Lavadas na Inocência',
    verse_range: '1-12',
    biblical_text: 'Davi suplica que Deus julgue a sua causa por andar em sinceridade e confiar sem vacilar; convida o Senhor a examinar rins e coração; evita a companhia de homens dissimulados e recusa participar de assembleias de malfeitores; lava as mãos na inocência para rodear o altar de Deus entoando ações de graças; expressa o amor ardente pelo lugar onde habita a glória divina e firma os pés em terreno plano para louvar na congregação.',
    exposition: 'O salmista apresenta a sua defesa não por arrogância presunçosa, mas como apelo à lealdade pactual autêntica perante o cinismo social circundante. O ato litúrgico de lavar as mãos e cercar o altar demonstra que o verdadeiro culto bíblico exige separação ética consciente de esquemas fraudulentos e desonestos.',
    life_application: 'Afaste-se de parcerias comprometidas com a corrupção ou práticas desleais. Preserve a retidão nos seus passos e valorize os momentos de comunhão espiritual e gratidão no convívio comunitário.',
  },
  {
    book: 'Salmos',
    chapter: 27,
    section_order: 1,
    section_title: 'A Luz e a Fortaleza da Minha Vida: A Busca por Uma Só Coisa e a Esperança Serena',
    verse_range: '1-14',
    biblical_text: 'Davi proclama com ousadia que o Senhor é sua luz e salvação, de modo que nada teme; mesmo diante de exércitos acampados o coração não desmaia; revela o desejo central da sua alma: habitar na Casa do Senhor todos os dias para contemplar a Sua beleza e meditar no Seu templo; ainda que pai e mãe o desamparem, o Senhor o acolherá; encerra com firme exortação: \'Espera no Senhor, anima-te, e ele fortalecerá o teu coração; espera, pois, no Senhor\'.',
    exposition: 'O Salmo 27 é o hino da coragem apoiada na devoção focalizada: a \'única coisa\' almejada pelo salmista dissipa o terror perante inimigos agressivos. A declaração de acolhimento maternal de Deus mesmo em caso de rejeição familiar estabelece a transcendência reconfortante da graça paternal do Criador.',
    life_application: 'Concentre as prioridades do seu coração na presença de Deus. Quando sentir medo, desamparo ou ansiedade diante do futuro, fortaleça a sua mente na oração e aprenda a esperar com serenidade a providência do Senhor.',
  },
  {
    book: 'Salmos',
    chapter: 28,
    section_order: 1,
    section_title: 'O Clamor das Mãos Erguidas: A Repulsa à Hipocrisia e o Pastor que Carrega nos Braços',
    verse_range: '1-9',
    biblical_text: 'Davi clama ao seu Rochedo para que não guarde silêncio, pois sem resposta desceria à cova; ergue as mãos ao santuário suplicando que não seja arrastado com os ímpios que falam paz ao próximo enquanto maquinam o mal no coração; afirma que Deus retribuirá aos malfeitores por ignorarem as obras de Suas mãos; celebra com júbilo a resposta à sua súplica, exaltando a Deus como força do Seu ungido e pedindo que apascente e sustente o povo para sempre.',
    exposition: 'O poema contrasta a hipocrisia social daqueles que mascaram ódios com discursos pacíficos com a transparência do orador que clama com mãos erguidas. A oração final apresenta Deus como o Pastor que carrega e sustenta o Seu rebanho nos braços, ilustrando a doçura do cuidado soberano.',
    life_application: 'Rejeite qualquer forma de hipocrisia ou segundas intenções nas suas relações com o próximo. Seja leal nas suas palavras e descanse na certeza de que Deus cuida de você e ampara os seus passos.',
  },
  {
    book: 'Salmos',
    chapter: 29,
    section_order: 1,
    section_title: 'A Voz do Trovão sobre as Águas: O Esplendor da Tempestade Cósmica e a Paz do Povo',
    verse_range: '1-11',
    biblical_text: 'Os seres celestiais são convocados a tributar glória e força ao Senhor na beleza da santidade; descreve o percurso da tempestade divina: a voz poderosa ressoa sobre as grandes águas, despedaça os cedros do Líbano fazendo-os saltar como bezerros, lança labaredas de fogo, faz tremer o deserto de Cades e despe as florestas; enquanto no Seu templo todos dizem \'Glória!\', o Senhor assenta-Se sobre o dilúvio como Rei eterno, abençoando o povo com paz.',
    exposition: 'O Salmo 29 despoja os mitos cananeus da fertilidade e tempestade (Baal), demonstrando que o domínio sobre os relâmpagos e furacões pertence exclusivamente a Javé. O clímax poético é surpreendente: o Deus cujo poder abala montanhas e florestas usa Sua soberania colossal para conceder ao Seu povo o dom tranquilo da paz (shalom).',
    life_application: 'Reconheça a majestade e o poder ilimitado do Criador sobre toda a natureza. Confie que o mesmo Deus que governa as tempestades é Aquele que guarda o seu coração e derrama serenidade sobre a sua caminhada.',
  },
  {
    book: 'Salmos',
    chapter: 30,
    section_order: 1,
    section_title: 'O Choro na Noite e a Alegria ao Amanhecer: As Cinzas Trocadas por Veste de Louvor',
    verse_range: '1-12',
    biblical_text: 'Composto para a dedicação da Casa, o salmo exalta a Deus por tê-lo retirado da cova sem permitir o triunfo do adversário; conclama os santos a cantarem e darem graças lembrando da santidade do Senhor, proferindo o célebre axioma: \'O choro pode durar uma noite, mas a alegria vem pela manhã\'; confessa que na prosperidade disse que jamais vacilaria, mas temeu quando Deus ocultou a face; encerra celebrando a cura: o luto transformou-se em dança e o pano de saco em festa de louvor perpétuo.',
    exposition: 'O Salmo 30 articula a maturidade do crente resgatado de perigo mortal: a autoconfiança ilusória construída em tempos de estabilidade fácil é desmascarada pelo sofrimento passageiro. A garantia de que a noite de pranto dá lugar ao alvorecer de júbilo fundamenta a esperança de que a disciplina divina é passageira, mas Seu favor permanece para sempre.',
    life_application: 'Não perca a esperança durante estações de dor, perda ou incerteza. Confie que as madrugadas escuras da vida são temporárias e que a graça de Deus trará alegria renovada e motivos para celebrar.',
  },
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

console.log(`\n🎉 Seed de Salmos 16 a 30 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
