import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '1 João',
    chapter: 1,
    section_order: 1,
    section_title: 'O Testemunho da Palavra da Vida, a Comunhão e o Andar na Luz',
    verse_range: '1-10',
    biblical_text: 'Proclamação inicial sobre o que existia desde o princípio, o que os olhos contemplaram, os ouvidos escutaram e as mãos apalparam a respeito do Verbo da vida; a manifestação histórica da vida eterna que estava junto ao Pai revelada para que haja plena comunhão com os apóstolos e com o Pai e Seu Filho Jesus Cristo para que a alegria seja completa; o anúncio de que Deus é luz e nEle não existe treva alguma; desmascaramento da incoerência daqueles que afirmam comunhão com Ele enquanto andam na escuridão mentindo e não praticando a verdade; a bênção do andar na luz com comunhão recíproca e purificação pelo sangue de Jesus de todo pecado; a refutação da autoilusão de quem afirma não ter pecado enganando a si mesmo; a promessa da fidelidade divina para perdoar e purificar os que confessam suas faltas; e o alerta de que negar o próprio pecado faz dEle mentiroso sem Sua palavra no coração.',
    exposition: '1 João 1 refuta o docetismo e o gnosticismo que espiritualizavam a fé desvinculando-a da realidade histórica e corpórea de Jesus. O autor estabelece que a espiritualidade autêntica repousa na comunhão transparente com Deus e com o próximo, definindo a luz divina não como perfeição orgulhosa, mas como honestidade moral na confissão de culpas e contínua purificação graciosa.',
    life_application: 'Abandone máscaras sociais e fingimentos nos seus relacionamentos e diante de Deus, reconhecendo com humildade suas próprias falhas e contradições. Busque a transparência e a integridade de conduta, encontrando no arrependimento sincero a liberdade para viver em paz e comunhão real com as pessoas.'
  },
  {
    book: '1 João',
    chapter: 2,
    section_order: 1,
    section_title: 'O Advogado dos Crentes, o Amor aos Irmãos e a Renúncia ao Espírito do Mundo',
    verse_range: '1-29',
    biblical_text: 'Instrução amorosa aos filhos na fé para não pecarem, assegurando que se alguém pecar temos um Advogado junto ao Pai, Jesus Cristo o justo, propiciação pelos nossos pecados e pelos do mundo inteiro; o teste prático do conhecimento de Deus alicerçado na guarda dos Seus mandamentos, desmascarando como mentiroso quem diz conhecê-Lo sem obedecer; dever de andar como Ele andou; o mandamento antigo e novo que dissipa as trevas pela luz verdadeira: amar o irmão permanecendo na luz, enquanto o ódio cega os olhos e mantém nas trevas; palavras pedagógicas dirigidas aos filhinhos perdoados, aos pais experientes e aos jovens fortalecidos que venceram o maligno; imperativo categórico para não amar o mundo nem as coisas que há no mundo, advertindo que o amor do Pai não reside em quem ama o mundo; denúncia dos três impulsos mundanos: a cobiça da carne, a cobiça dos olhos e a ostentação dos bens, lembrando que o mundo e sua cobiça passam mas quem faz a vontade divina permanece para sempre; alerta sobre a última hora e o surgimento de anticristos que saíram do meio comunitário por não pertencerem a ele; e o consolo da unção que permanece ensinando todas as coisas para habitar continuamente em Cristo.',
    exposition: 'O segundo capítulo vincula o conhecimento ontológico de Deus à prova ética inegociável do amor fraterno e da obediência concreta. João desconstrói as pretensões de iluminação mística dos dissidentes gnósticos expondo a idolatria do sistema mundano fundado no consumismo, na vaidade visual e no orgulho material, erguendo a unção interior do Espírito como salvaguarda da comunidade contra discursos sedutores.',
    life_application: 'Não permita que os atrativos da ostentação, do consumismo desenfreado ou das vaidades sociais sufoquem os seus valores éticos mais nobres. Avalie a autenticidade de sua fé pelo amor genuíno e pelo respeito demonstrado aos seus semelhantes, mantendo a coerência entre o que você professa e a maneira como age no dia a dia.'
  },
  {
    book: '1 João',
    chapter: 3,
    section_order: 1,
    section_title: 'A Dignidade dos Filhos de Deus, o Amor em Ação e a Certeza do Coração',
    verse_range: '1-24',
    biblical_text: 'Contemplação maravilhada do amor concedido pelo Pai ao sermos chamados e de fato sermos filhos de Deus, ignorados pelo mundo porque não O conheceu; certeza de que na manifestação futura seremos semelhantes a Ele ao contemplá-Lo face a face, purificando a si mesmo todo aquele que mantém essa esperança; constatação de que o pecado é a transgressão da lei e em Cristo não existe pecado, tornando incompatível a permanência habitual no erro com a comunhão nEle; distinção manifesta entre os filhos de Deus e os do diabo: quem não pratica a justiça e não ama o irmão não procede de Deus; recordação da mensagem primitiva de amor mútuo contrastada com a atitude fratricida de Caim motivada pela inveja de suas obras más perante as justas do irmão; superação da morte para a vida evidenciada no amor fraternal, enquanto o ódio equivale a homicídio; revelação do amor supremo em Cristo que deu Sua vida por nós obrigando-nos a doar a vida pelos irmãos; exigência prática: quem possui bens deste mundo e fecha o coração ao irmão necessitado como permanece nele o amor de Deus; apelo pastoral: não amemos de palavra nem de língua mas por obras e em verdade; e a tranquilidade da consciência perante Deus quando o coração não nos condena, guardando Seus mandamentos de crer no nome de Seu Filho e amar-nos mutuamente pelo Espírito concedido.',
    exposition: '1 João 3 define a filiação divina não como título honorífico formal, mas como regeneração antropológica que produz justiça e caridade concreta. O autor elimina a ambiguidade moral ao equiparar a indiferença social e o ódio ao assassinato arquetípico de Caim, definindo o amor ágape pela medida do sacrifício voluntário e da partilha material com o necessitado, garantindo serenidade e intrepidez na oração.',
    life_application: 'Pratique a solidariedade sincera por meio de ações concretas e ajuda prática, evitando discursos de empatia que não se traduzem em alívio da necessidade alheia. Cuide com atenção da sua consciência e das suas motivações, mantendo o coração livre de amarguras e sentimentos destrutivos de inveja ou rancor.'
  },
  {
    book: '1 João',
    chapter: 4,
    section_order: 1,
    section_title: 'O Discernimento dos Espíritos, a Origem do Amor e o Fim do Medo',
    verse_range: '1-21',
    biblical_text: 'Admoestação para não crer em qualquer espírito mas provar se procedem de Deus diante da profusão de falsos profetas pelo mundo; o critério infalível da confissão da encarnação histórica de Jesus Cristo em carne provindo de Deus, enquanto o espírito que nega a Jesus pertence ao anticristo já atuante; vitória dos filhinhos sobre eles porque maior é Aquele que está em vós do que aquele que está no mundo; desmascaramento dos opositores que falam a linguagem mundana atraindo os seus pares, contrastados com os que conhecem a Deus ouvindo a instrução apostólica distinguindo o espírito da verdade do espírito do erro; apelo insistente ao amor mútuo porquanto o amor procede de Deus e quem ama é nascido de Deus e conhece a Deus; proclamação categórica: quem não ama não conhece a Deus pois Deus é amor; revelação histórica do amor divino no envio do Filho unigênito para vivermos por meio dEle não por nós termos amado a Deus mas por Ele nos ter amado enviando Seu Filho como propiciação pelos nossos pecados; imperativo de amar-se uns aos outros para que Deus permaneça em nós e Seu amor seja aperfeiçoado; testemunho da habitação do Espírito e da visão do Salvador do mundo; e a consagração da vitória sobre a ansiedade: no amor não há medo antes o perfeito amor lança fora o medo porque o medo supõe castigo; nós O amamos porque Ele nos amou primeiro; refutação da contradição: se alguém disser que ama a Deus e odiar o seu irmão é mentiroso pois quem não ama a seu irmão a quem vê não pode amar a Deus a quem não vê, selando o mandamento: quem ama a Deus ame também a seu irmão.',
    exposition: 'O quarto capítulo constrói o apogeu da teologia joanina identificando a própria essência de Deus com o amor oblativo (agapē). João estabelece a confissão da humanidade real do Salvador como filtro dogmático contra heresias dualistas, desmantelando a neurose do medo e da punição mediante a certeza do acolhimento paterno; a impossibilidade de amar o invisível enquanto se despreza o irmão empírico desarticula qualquer espiritualidade desencarnada ou elitista.',
    life_application: 'Não permita que o medo do futuro, da rejeição ou do julgamento alheio paralise a sua capacidade de agir com generosidade e confiança. Compreenda que o verdadeiro respeito e amor ao Criador se manifestam na prática diária de consideração, acolhimento e perdão voltados aos seres humanos reais e imperfeitos com quem você convive.'
  },
  {
    book: '1 João',
    chapter: 5,
    section_order: 1,
    section_title: 'A Fé que Vence o Mundo, o Tríplice Testemunho e a Plena Convicção da Vida Eterna',
    verse_range: '1-21',
    biblical_text: 'Afirmação de que todo aquele que crê que Jesus é o Cristo é nascido de Deus e quem ama ao que gerou ama também ao que dEle foi gerado; prova do amor aos filhos de Deus na obediência a Seus mandamentos os quais não são pesados porquanto tudo o que é nascido de Deus vence o mundo sendo esta a vitória que vence o mundo a nossa fé; identificação do vencedor na pessoa que crê que Jesus é o Filho de Deus Aquele que veio por meio de água e sangue não apenas com água mas com água e sangue tendo o Espírito como testemunho fiel pois o Espírito é a verdade; harmonia dos três testemunhos convergentes: o Espírito, a água e o sangue; superioridade do testemunho divino sobre o testemunho humano atestando a vida eterna que reside em Seu Filho onde quem tem o Filho tem a vida e quem não tem o Filho não tem a vida; objetivo declarado do escrito: para que saibais que tendes a vida eterna vós que credes no nome do Filho de Deus; certeza audaciosa da oração sabendo que se pedirmos algo segundo a Sua vontade Ele nos ouve concedendo o que Lhe foi suplicado; conselho de intercessão e socorro ao irmão que comete falta que não conduz à morte; síntese da santidade regenerada sabendo que todo o nascido de Deus não vive no pecado antes o Filho de Deus o protege e o maligno não o toca; convicção comunitária: sabemos que somos de Deus e que o mundo inteiro jaz no maligno; certeza da vinda do Filho concedendo entendimento para conhecer o Verdadeiro e permanecer nEle; e a advertência de encerramento: Filhinhos, guardai-vos dos ídolos. Amém.',
    exposition: '1 João 5 coroa a epístola com a epistemologia da certeza escatológica e da vitória moral sobre as pressões idolátricas do império. O tríplice testemunho histórico-pneumático (batismo, cruz e Espírito) sela a messianidade de Jesus contra distorções especulativas; a vida eterna é celebrada como realidade presente que capacita a oração confiante e assegura a proteção comunitária contra as estruturas alienantes do mundo corrompido, encerrando com o imperativo de pureza contra todo ídolo.',
    life_application: 'Mantenha a segurança nas suas convicções morais e na proteção divina, sem se deixar intimidar pelas pressões ou modismos passageiros da sociedade. Busque clareza em suas orações e planos, agindo com sabedoria para amparar os que fraquejam e mantendo-se vigilante para não colocar nada material ou transitório no lugar mais nobre do seu coração.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '1 joão' OR book = '1 João') AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  for (const exp of expositions) {
    deleteStmt.run(exp.chapter);
    insertStmt.run(
      exp.book, exp.chapter, exp.section_order, exp.section_title, exp.verse_range,
      exp.biblical_text, exp.exposition, exp.life_application
    );
    console.log(`✓ 1 João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 5 de 1 João...');
seed();
console.log('Primeira Epístola de João selada integralmente com sucesso!');
