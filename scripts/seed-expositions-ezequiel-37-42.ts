import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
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

const expositions: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 37,
    section_order: 1,
    section_title: 'O Vale de Ossos Secos e a União das Duas Varas: A Ressurreição Nacional pelo Espírito e a Aliança Eterna',
    verse_range: '1-28',
    biblical_text: "A mão do Senhor pousa sobre Ezequiel e o Espírito o conduz ao meio de um vale amplo repleto de ossos humanos ressequidos; o Senhor faz o profeta andar ao redor deles e pergunta: 'Filho do homem, poderão reviver estes ossos?', ao que ele responde com reverência: 'Senhor Deus, tu o sabes'; sob ordem divina, profetiza sobre os ossos anunciando a entrada do fôlego de vida; ouve-se um estrépito e um tremor, e os ossos se juntam cada um ao seu osso, cobrindo-se de tendões, carne e pele, mas sem fôlego neles; o Senhor manda profetizar ao Espírito (Ruach) para soprar dos quatro ventos sobre aqueles mortos; o fôlego entra neles, revivem e põem-se em pé como um exército imenso; Deus decodifica a visão: esses ossos são toda a casa de Israel que dizia: 'Os nossos ossos secaram-se e a nossa esperança pereceu'; o Senhor promete abrir suas sepulturas, tirá-los dos túmulos e conduzi-los à terra de Israel colocando neles o Seu Espírito; em seguida, ordena tomar duas varas de madeira: uma para Judá e seus companheiros, e outra para José (Efraim) e seus aliados, juntando-as em uma só vara na sua mão; o Senhor explica que unificará as duas partes divididas do povo em um só reino sobre os montes de Israel, com um só rei sobre eles (o servo Davi), purificados de suas abominações e habitando sob um pacto perpétuo de paz com o santuário divino estabelecido para sempre no meio deles.",
    exposition: 'Ezequiel 37 conjuga duas das mais poderosas revelações escatológicas da Bíblia. A ressurgência dos ossos secos mediante a ação soberana da Palavra e do Ruach (Espírito/Vento/Fôlego) desconstrói o niilismo antropológico do exílio, afirmando a capacidade criadora de Deus de recriar vida a partir do nada; o ato das duas varas unificadas cancela a secular cisão monárquica do reino dividido, restabelecendo a indivisibilidade da comunidade sob o cajado messiânico.',
    life_application: 'Não se entregue ao desespero nem considere causas ou situações como mortas e sem conserto. Confie no poder soberano de Deus para soprar vida, esperança e renovação mesmo nos cenários mais desolados, buscando sempre a unidade, o perdão e a reconciliação com o próximo.'
  },
  {
    book: 'Ezequiel',
    chapter: 38,
    section_order: 1,
    section_title: 'A Invasão de Gogue da Terra de Magogue: A Confederação do Extremo Norte e o Julgamento Cósmico',
    verse_range: '1-23',
    biblical_text: 'A palavra do Senhor ordena a Ezequiel voltar o rosto contra Gogue, príncipe de Rôs, Meseque e Tubal, na terra de Magogue; o Senhor declara-Se contra ele, afirmando que porá anzóis nas suas queixadas e o fará marchar com um formidável exército de cavalos, cavaleiros armados e multidão com escudos e capacetes; com ele congregam-se tropas da Pérsia, Etiópia e Pute, além de Gomer e da casa de Togarma das bandas do extremo norte com muitos povos; o Senhor anuncia que nos últimos anos Gogue invadirá uma terra recuperada da espada, cujos habitantes foram recolhidos de muitas nações e habitam seguros sem muros, portas nem ferrolhos nos montes de Israel; Gogue subirá com pensamentos malévolos para saquear despojos e tomar bens; contudo, no dia em que Gogue avançar contra Israel, o furor de Deus subirá às Suas narinas; haverá um grande tremor na terra de Israel de modo que peixes, aves, feras e todos os seres humanos tremerão, desmoronando montes e muralhas; o Senhor convocará a espada contra Gogue em todos os montes, com praga, sangue, chuva torrencial, pedras de saraiva, fogo e enxofre caindo sobre as suas hostes, para manifestar Sua santidade perante muitas nações para que saibam que Ele é o Senhor.',
    exposition: 'O capítulo 38 introduz o paradigma da apocalíptica cósmica em Ezequiel. A figura arquetípica de Gogue representa a coalizão final de todas as forças do caos e da rebelião imperial que conspiram contra a paz do povo da aliança; a vitória não é obtida por armas humanas, mas pela teofania soberana do Criador que utiliza as próprias forças cósmicas da criação para desmantelar o orgulho militar das nações invasoras.',
    life_application: 'Compreenda que a paz dos justos não depende de fortalezas materiais vulneráveis, mas da proteção invisível e constante do Senhor. Não tema conspirações ou ameaças desmedidas do mal, descansando na certeza de que a justiça divina triunfará sobre todas as forças de desagregação e violência.'
  },
  {
    book: 'Ezequiel',
    chapter: 39,
    section_order: 1,
    section_title: 'A Queda Definitiva de Gogue e o Vale dos Viajantes: As Sete Armas, os Sete Meses e a Efusão do Espírito',
    verse_range: '1-29',
    biblical_text: 'Reiteração do oráculo contra Gogue: o Senhor o arrancará do extremo norte e o conduzirá aos montes de Israel, quebrando o arco de sua mão esquerda e derrubando as flechas de sua mão direita; Gogue e suas hostes tombarão sobre os montes de Israel servindo de alimento a aves de rapina e feras do campo; Deus enviará fogo sobre Magogue e sobre os que habitam seguros nas ilhas marítimas para santificar o Seu Santo Nome; descreve a magnitude do despojo: durante sete anos os moradores das cidades de Israel queimarão as armas abandonadas (escudos, arcos, dardos e lanças) como lenha, sem precisar cortar árvores da floresta; o Senhor designará a Gogue um lugar de sepultura em Israel no vale dos Viajantes ao oriente do mar, que se chamará vale da Multidão de Gogue (Hamom-Gogue); a casa de Israel levará sete meses sepultando os cadáveres para purificar a terra; Deus convoca as aves dos céus e os animais a um grande sacrifício para comerem carne de guerreiros e beberem sangue de príncipes da terra; encerra revelando que as nações compreenderão que Israel foi ao exílio por suas próprias iniquidades, mas agora o Senhor reunirá todos os dispersos sem deixar ninguém para trás, derramando plenamente o Seu Espírito sobre a casa de Israel para nunca mais esconder deles a Sua face.',
    exposition: 'Ezequiel 39 conclui a teodiceia dos oráculos escatológicos. A utilização das armas como combustível por sete anos e a purificação topográfica durante sete meses simbolizam a totalidade e a perfeição da purificação litúrgica da terra corrompida pela violência; a conclusão do drama histórico coincide com a eliminação definitiva do opróbrio da diáspora e a efusão irreversível do Espírito sobre a comunidade redimida.',
    life_application: 'Acredite que nenhum tempo de aflição ou perseguição dura para sempre, pois a paz definitiva é o destino reservado para os fiéis. Viva com gratidão pela promessa de restauração completa, deixando que a presença renovadora do Espírito ilumine suas escolhas cotidianas.'
  },
  {
    book: 'Ezequiel',
    chapter: 40,
    section_order: 1,
    section_title: 'A Visão do Novo Templo e o Homem com a Cana de Medir: Os Muros, os Átrios e as Portas Celestiais',
    verse_range: '1-49',
    biblical_text: "No vigésimo quinto ano do cativeiro, no princípio do ano, aos dez dias do mês, no décimo quarto ano após a queda da cidade de Jerusalém, a mão do Senhor vem sobre Ezequiel e o leva em visões divinas à terra de Israel, colocando-o sobre um monte muito alto no qual havia uma estrutura como de cidade voltada para o sul; ali vê um homem cujo aspecto parecia de bronze polido, em pé junto à porta com um cordel de linho e uma cana de medir na mão; o mensageiro ordena: 'Filho do homem, vê com os teus olhos, ouve com os teus ouvidos e põe no teu coração tudo o que eu te mostrar, pois foste trazido aqui para isso; e anuncia à casa de Israel tudo o que vires'; o homem mede o muro exterior ao redor de todo o edifício sagrado, com seis côvados de comprimento por cana (cada côvado com quatro dedos a mais que o comum); mede sucessivamente a porta oriental com seus degraus, soleira, câmaras de guarda, vestíbulo e pilares; em seguida, mede o átrio exterior com suas trinta câmaras e pavimento ornamentado; conduz o profeta e mede a porta norte e a porta sul do átrio exterior com suas dimensões idênticas e câmaras de vigia; mede a porta sul, a porta oriental e a porta norte do átrio interior; examina as salas destinadas a lavar o holocausto e as mesas de pedra lavrada para o abate dos sacrifícios; mede os aposentos para os sacerdotes cantores e servidores do santuário, e mede o vestíbulo do templo com suas colunas laterais imponentes.",
    exposition: 'Ezequiel 40 abre a grande visão final da restauração arquitetônica e cúltica (capítulos 40 a 48). As medições minuciosas efetuadas pelo mensageiro celestial de bronze com a cana revelam que a nova realidade sagrada não procede da improvisação humana, mas de um projeto celestial meticuloso de santidade e ordem geométrica, projetado para estabelecer fronteiras inegociáveis entre o sagrado e o profano.',
    life_application: 'Valorize a ordem, o planejamento cuidadoso e a disciplina em seus projetos e realizações. Compreenda que a verdadeira espiritualidade se expressa na coerência, na dedicação aos detalhes nobres e no respeito aos limites éticos que preservam a integridade e a paz.'
  },
  {
    book: 'Ezequiel',
    chapter: 41,
    section_order: 1,
    section_title: 'As Medições do Santo dos Santos e as Paredes com Querubins e Palmeiras: O Altar de Madeira e o Lugar Puríssimo',
    verse_range: '1-26',
    biblical_text: "O mensageiro celestial conduz Ezequiel ao interior do templo e mede as ombreiras e as paredes da entrada principal; o comprimento da nave é de quarenta côvados e a largura de vinte côvados; em seguida, o mensageiro entra sozinho no recinto interior e mede a entrada e o Santo dos Santos: vinte côvados de comprimento por vinte côvados de largura diante da nave, dizendo: 'Este é o Santo dos Santos'; mede a parede da casa e as câmaras laterais dispostas em três andares sobrepostos ao redor do santuário, trinta em cada andar, sem estarem fixadas na parede principal do templo; mede as áreas abertas e a largura das fundações; no interior do templo, todas as paredes ao redor, tanto no recinto interno quanto externo, eram entalhadas com relevos ornamentais magníficos de querubins alternados com palmeiras: cada querubim possuía duas faces, uma face de homem voltada para a palmeira de um lado e uma face de leão voltada para a palmeira do outro lado, cobrindo todo o edifício até acima da entrada; diante do Santo dos Santos estava um altar de madeira de três côvados de altura e dois côvados de comprimento com cantos, base e paredes de madeira, sobre o qual o guia declara: 'Esta é a mesa que está perante o Senhor'; descreve as portas dobráveis de duas folhas ornadas de querubins e palmeiras de madeira e o vestíbulo com janelas gradeadas.",
    exposition: "O capítulo 41 penetra no núcleo litúrgico da nova arquitetura sagrada. O Santo dos Santos perfeitamente cúbico (20x20x20 côvados) e a iconografia das paredes (querubins e palmeiras) evocam a reconciliação e o retorno ao Éden primordial da presença de Deus; o altar de madeira qualificado como a 'mesa perante o Senhor' antecipa a transição do sacrifício sangrento para a comunhão pacífica e solene à mesa da aliança restaurada.",
    life_application: 'Cultive um ambiente interior de reverência, paz e beleza espiritual em suas ações e pensamentos. Lembre-se de que a verdadeira grandeza nasce da comunhão humilde e sincera com Deus, vivendo cada dia como quem serve à mesa sagrada da integridade e da paz.'
  },
  {
    book: 'Ezequiel',
    chapter: 42,
    section_order: 1,
    section_title: 'As Câmaras dos Sacerdotes e as Medições do Muro Externo: A Guarda das Vestes Sagradas e a Linha de Separação',
    verse_range: '1-20',
    biblical_text: 'O homem celestial conduz Ezequiel para fora até o átrio exterior em direção ao norte e introduz o profeta no complexo das câmaras de três andares que estavam defronte do edifício sagrado; as galerias superiores eram mais estreitas que as inferiores e médias porque não possuíam colunas de sustentação como os pátios; as câmaras santas destinam-se aos sacerdotes que se aproximam do Senhor para comerem das coisas santíssimas (as ofertas de manjares, os sacrifícios pelo pecado e pela culpa); ali os sacerdotes depositam as vestes sagradas com que ministram diante de Deus, não podendo sair com elas para o átrio do povo sem antes despirem essas vestes e vestirem trajes comuns para não santificarem o povo com suas roupas de culto; ao concluir as medições internas do santuário, o mensageiro leva Ezequiel para fora pela porta oriental e mede a área externa ao redor: mede o lado oriental com a cana de medir, obtendo quinhentas canas; mede o lado norte, quinhentas canas; mede o lado sul, quinhentas canas; e mede o lado ocidental, quinhentas canas; o muro media quinhentas canas de comprimento e quinhentas de largura ao redor, com a finalidade expressa e solene de fazer separação entre o que é santo e o que é comum e profano.',
    exposition: 'Ezequiel 42 encerra o circuito arquitetônico exterior destacando a função reguladora das câmaras sacerdotais e a separação espacial. As dimensões grandiosas do quadrilátero de quinhentas canas estabelecem uma zona de amortecimento litúrgico inegociável, afirmando que a contaminação moral e idolátrica do passado jamais voltará a violar a santidade da presença divina no meio do povo.',
    life_application: 'Aprenda a estabelecer limites saudáveis e necessários em sua vida pessoal, emocional e profissional, protegendo seus valores éticos e princípios espirituais contra contaminações tóxicas. Saiba separar o que é nobre e digno do que é vulgar e passageiro, vivendo com prudência e propósito.'
  }
];

const seedExpositions = () => {
  console.log(`Conectando ao banco SQLite: ${dbPath}`);

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Ezequiel' OR book = 'Ezequiel') 
      AND chapter = ?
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

  const runSeed = db.transaction(() => {
    const chapters = Array.from(new Set(expositions.map(e => e.chapter)));
    
    for (const chapter of chapters) {
      deleteStmt.run(chapter);
      console.log(`Capítulo anterior limpo para idempotência: Ezequiel ${chapter}`);
    }

    for (const item of expositions) {
      insertStmt.run(item);
      console.log(`Inserido com sucesso: ${item.book} ${item.chapter}:${item.verse_range} - "${item.section_title}"`);
    }
  });

  try {
    runSeed();
    console.log(`\nSeed de Ezequiel 37 a 42 finalizado com sucesso e atomicidade transacional.`);
  } catch (error) {
    console.error('Erro durante a execução do seed de Ezequiel 37-42:', error);
    throw error;
  }
};

seedExpositions();
