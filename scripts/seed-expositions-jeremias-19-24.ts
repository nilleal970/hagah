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

const jeremias19_24Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 19,
    section_order: 1,
    section_title: 'A Botija de Barro Quebrada no Vale de Ben-Hinom: A Destruição Irreparável e o Julgamento da Hipocrisia',
    verse_range: '1-15',
    biblical_text: 'O Senhor ordena a Jeremias adquirir uma botija de barro de oleiro e conduzir anciãos do povo e sacerdotes idosos para além da porta do Oleiro até o vale de Ben-Hinom; ali proclama a palavra do Senhor sobre a catástrofe que fará retinir os ouvidos de quem dela ouvir, decorrente do sangue inocente derramado e dos altares acesos a Baal para sacrifício de filhos; anuncia que aquele lugar deixará de se chamar Tofete para se chamar Vale da Matança, onde os planos de Judá serão frustrados e a cidade sitiada sofrerá fome extrema a ponto de comer a carne dos próprios filhos; sob a ordem divina, Jeremias quebra a botija diante dos olhos dos homens que o acompanhavam e declara: \'Assim diz o Senhor dos Exércitos: Deste modo quebrarei este povo e esta cidade, como se quebra o vaso do oleiro que não pode mais ser restaurado\'; ao retornar de Tofete, põe-se no átrio do templo e reafirma a toda a assembleia que Deus trará sobre a cidade todo o mal anunciado por causa de sua obstinação impenitente.',
    exposition: 'Jeremias 19 radicaliza o motivo cerâmico do capítulo anterior. Enquanto o vaso ainda macio na roda podia ser remodelado, a botija já cozida no forno de olaria despedaça-se de forma irreversível e fragmentária, selando visual e liturgicamente o esgotamento do tempo de tolerância histórica e a inviabilidade de reforma de um sistema que sacrificava sua infância e mercantilizava o sagrado.',
    life_application: 'Não endureça sua consciência perante correções éticas e princípios morais essenciais. Reconheça desvios enquanto há oportunidade de reconciliação, lembrando-se de que a insistência cega no erro produz quebras e consequências difíceis de reparar.'
  },
  {
    book: 'Jeremias',
    chapter: 20,
    section_order: 1,
    section_title: 'O Tronco de Passur e o Fogo nos Ossos: A Perseguição Institucional e o Grito Existencial do Profeta',
    verse_range: '1-18',
    biblical_text: 'O sacerdote Passur, presidente e superintendente do templo do Senhor, ouve as profecias públicas de Jeremias, manda açoitá-lo fisicamente e prende-o no tronco junto à porta superior de Benjamim; no dia seguinte, ao soltá-lo do suplício, Jeremias declara que o Senhor não mais o chama Passur, mas Magor-Missabibe (Terror por todos os lados), profetizando que ele e seus amigos serão entregues aos olhos dos babilônios e levados cativos para morrer no exílio; em seguida, o profeta derrama sua mais dramática confissão íntima, queixando-se de ter sido persuadido por Deus e virado objeto de escárnio cotidiano: \'Se eu disser: Não me lembrarei dele e não falarei mais em seu nome, então isso fica no meu coração como fogo ardente retido nos meus ossos; fico exausto de suportar e não posso\'; denuncia amigos íntimos que espionavam suas palavras esperando sua queda; contudo, exalta o Senhor como guerreiro valente ao seu lado, passando em seguida ao extremo lamento poético amaldiçoando o dia do próprio nascimento.',
    exposition: 'Jeremias 20 atinge o ápice biográfico do sofrimento e das \'Confissões\' do profeta. O choque frontal com a autoridade policial do templo (Passur) demonstra o custo físico da fidelidade vocacional, enquanto a metáfora do fogo incombustível nos ossos expõe a compulsão irreprimível da Palavra de Deus sobre a consciência do mensageiro, que mesmo dilacerado pela depressão e hostilidade não consegue calar a verdade.',
    life_application: 'Permaneça fiel à integridade moral e à sua vocação mesmo quando enfrentar incompreensões severas, isolamento social ou agressões injustas. Encontre em Deus a força para suportar momentos de abatimento emocional, sabendo que a verdade que você defende não será apagada pelo escárnio.'
  },
  {
    book: 'Jeremias',
    chapter: 21,
    section_order: 1,
    section_title: 'A Consulta de Zedequias e os Dois Caminhos: O Cerco de Nabucodonosor e a Opção da Vida pela Rendição',
    verse_range: '1-14',
    biblical_text: 'A palavra vem a Jeremias quando o rei Zedequias envia Passur, filho de Malquias, e o sacerdote Sofonias suplicando que consulte ao Senhor, na esperança de que Deus faça alguma de Suas antigas maravilhas e afaste Nabucodonosor, rei da Babilônia, que sitiava Jerusalém; o profeta responde que o Senhor lutará não a favor, mas contra eles, com mão estendida e braço forte, ferindo habitantes e animais com grande peste e entregando o rei e os sobreviventes sem compaixão; proclama ao povo o princípio decisivo: \'Eis que ponho diante de vós o caminho da vida e o caminho da morte: quem ficar nesta cidade morrerá à espada, pela fome e pela peste; mas o que sair e se render aos caldeus viverá e terá a sua vida por despojo\'; adverte a dinastia real a julgar com retidão e socorrer o espoliado todas as manhãs para que o fogo do juízo não consuma a cidade.',
    exposition: 'O capítulo 21 subverte a ideologia régia militarista de Sião. A expectativa de um novo milagre automático semelhante ao livramento contra Senaqueribe (Isaías 37) é confrontada com a realidade moral: Deus combate contra os próprios muros rebeldes. O convite à rendição aos caldeus ressignifica a sobrevivência física como juízo pedagógico divino e preservação da vida do remanescente.',
    life_application: 'Não confie em milagres mágicos ou rituais automáticos para livrá-lo de consequências decorrentes de escolhas éticas erradas. Seja humilde para reconhecer realidades difíceis e escolher o caminho da responsabilidade, da retidão e da preservação da vida.'
  },
  {
    book: 'Jeremias',
    chapter: 22,
    section_order: 1,
    section_title: 'O Julgamento da Dinastia Real e o Enterro de Jumento: A Cobiça de Jeoaquim e o Anel Arrancado de Conias',
    verse_range: '1-30',
    biblical_text: 'Ordem para descer ao palácio do rei de Judá e proclamar que se praticarem a justiça, livrando o espoliado e não explorando o órfão nem a viúva, monarcas continuarão entrando por aquelas portas; mas se não ouvirem, o palácio será desolado; oráculo contra Salum (Jeoacaz), anunciando que não retornará do cativeiro no Egito, morrendo no lugar para onde foi desterrado; pronunciamento de \'Ai\' contra o tirano Jeoaquim, que constrói palácios amplos com aposentos arejados e cedro nobre sem pagar o salário dos seus trabalhadores; questiona se ostentar cedro faz dele verdadeiro rei, lembrando que seu pai Josias julgou a causa do pobre e necessitado e por isso foi próspero e conheceu a Deus; profetiza que Jeoaquim não terá lamento público e será sepultado como jumento, arrastado e jogado para fora dos muros; encerra contra Conias (Joaquim), afirmando que ainda que fosse o anel de selar na mão direita divina, dali seria arrancado e entregue aos caldeus, ordenando que se registre este homem como privado de posteridade que reine no trono de Davi.',
    exposition: 'Jeremias 22 realiza a autópsia moral da monarquia tardia de Judá. A crítica contundente à ostentação edilícia de Jeoaquim assente na exploração salarial sintetiza o abismo entre o verdadeiro conhecimento de Deus (definido estritamente como a defesa judicial do necessitado) e a paranoia suntuosa do poder corrupto, selando a descontinuidade biológica imediata da linhagem real em Conias.',
    life_application: 'Entenda que o verdadeiro sucesso e dignidade não consistem em ostentar riquezas materiais, construir privilégios ou explorar o trabalho alheio. Conhecer a Deus na prática significa tratar as pessoas com justiça, honrar compromissos financeiros e defender os mais vulneráveis.'
  },
  {
    book: 'Jeremias',
    chapter: 23,
    section_order: 1,
    section_title: 'O Renovo Justo e os Falsos Profetas que Furtam a Palavra: O Senhor Justiça Nossa e o Fogo que Quebra a Rocha',
    verse_range: '1-40',
    biblical_text: 'Pronunciação de advertência contra os pastores infiéis que destroem e dispersam as ovelhas do pasto do Senhor; Deus promete recolher o remanescente e estabelecer pastores dignos que apascentarão sem medo; proclama a promessa messiânica: \'Eis que vêm dias em que levantarei a Davi um Renovo Justo; ele reinará como rei, agirá com sabedoria e praticará o direito e a justiça na terra; nos seus dias Judá será salva e Israel habitará seguro; e este será o seu nome: O Senhor Justiça Nossa\'; em seguida, ataca a corrupção generalizada dos profetas de Jerusalém que cometem adultérios, andam na mentira e fortalecem as mãos dos malfeitores proclamando paz àqueles que desprezam a Deus; indaga: \'Quem esteve no conselho do Senhor para ver e ouvir a sua palavra?\'; o Senhor desmascara sonhos vazios e adverte: \'O que tem a palha com o trigo? Não é a minha palavra como fogo e como martelo que esmiúça a penha?\'; condena os profetas que furtam palavras uns dos outros e usam com leviandade a expressão \'peso do Senhor\'.',
    exposition: 'O capítulo 23 articula a teologia pastoral do Reino messiânico em oposição ao clientelismo das lideranças palacianas e religiosas. O anúncio de \'Yahweh Tsedikenu\' contrapõe a justiça real salvífica à hipocrisia de profetas comerciais que tranquilizavam consciências rebeldes, reafirmando que a Palavra de Deus atua com a autoridade penetrante do fogo que purifica e do martelo que desmancha a rigidez humana.',
    life_application: 'Tenha discernimento perante discursos que prometem facilidades, isenção moral e paz sem compromisso com a justiça. Permita que a Palavra de Deus atue profundamente no seu coração, quebrando resistências de orgulho e orientando sua conduta diária na retidão.'
  },
  {
    book: 'Jeremias',
    chapter: 24,
    section_order: 1,
    section_title: 'A Visão das Duas Cestas de Figos no Pátio do Templo: O Exílio Preservador e a Ruína do Remanescente Soberbo',
    verse_range: '1-10',
    biblical_text: 'Depois que Nabucodonosor deportou Jeconias (Conias), príncipes, artífices e ferreiros de Jerusalém para a Babilônia, o Senhor faz Jeremias contemplar duas cestas de figos postas diante do templo; uma cesta continha figos excelentes, muito bons, como os figos temporãos de primeira safra; a outra continha figos muito ruins, podres e imprestáveis que não podiam ser comidos de tão amargos; o Senhor indaga o que o profeta vê e decodifica a revelação: os deportados de Judá enviados para a Babilônia são como os figos bons, sobre os quais Deus porá Seus olhos para o bem, trazendo-os de volta, edificando-os sem destruir e concedendo-lhes um coração para conhecê-lO como único Senhor, tornando-se o Seu povo com retorno sincero; em contraste radical, o rei Zedequias, os nobres remanescentes em Jerusalém e os que fugiram para o Egito são como os figos podres, entregues à dispersão, ao espanto, à espada, à fome e à peste até serem exterminados da terra herdada.',
    exposition: 'Jeremias 24 realiza uma surpreendente inversão teológica e sociológica do exílio. Contrariando o senso comum que via os deportados como desgraçados amaldiçoados e os que permaneceram em Sião como os justos abençoados, a visão profética declara que o cativeiro babilônico atuou providencialmente como estufa de preservação moral do remanescente da graça, enquanto os nacionalistas obstinados em Jerusalém caminhavam para o apodrecimento definitivo.',
    life_application: 'Não julgue a bênção de Deus pelas aparências imediatas de conforto ou posição social, nem considere as dificuldades como abandono divino. Deus frequentemente usa tempos de disciplina, transição e aparente perda para purificar o coração e preparar um recomeço sólido e abençoado.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 19 a 24 de Jeremias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Jeremias' OR book = 'Jeremias') AND chapter = ?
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
      console.log(`✓ Inserido Jeremias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(jeremias19_24Data);
  console.log(`Concluído com sucesso! ${jeremias19_24Data.length} seções inseridas.`);
}

seed();
