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

const ezequiel31_36Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 31,
    section_order: 1,
    section_title: 'O Cedro Imponente do Líbano e a Descida ao Abismo: A Soberba Arbórea e o Luto no Éden Terreno',
    verse_range: '1-18',
    biblical_text: 'No décimo primeiro ano, no terceiro mês, ao primeiro dia do mês, a palavra do Senhor ordena a Ezequiel dirigir-se a Faraó e a suas multidões: a quem te assemelhas na tua grandeza? Compara o Egito a um majestoso cedro do Líbano, com ramos formosos, folhagem espessa e copa elevada entre as nuvens; as águas profundas o fizeram crescer e os ribeiros o tornaram mais alto que todas as árvores do campo; todas as aves do céu se aninhavam nos seus ramos e todas as feras davam à luz sob suas ramagens, vivendo à sua sombra grandes nações; os cedros no jardim de Deus (o Éden) não se igualavam à sua formosura e todas as árvores tinham inveja dele; contudo, porque o seu coração se elevou pela sua estatura e ergueu o topo entre as nuvens, o Senhor o entregou na mão da mais poderosa entre as nações para punir a sua impiedade; estrangeiros cruéis o cortaram e deixaram seus ramos quebrados em todos os vales; as nações retiraram-se de sua sombra e a terra estremeceu quando Deus o fez descer ao Seol juntamente com os que descem à cova, consolando no abismo as outras árvores altivas que outrora tombaram; encerra afirmando que assim sucederá a Faraó e a todo o seu fausto militar.',
    exposition: 'Ezequiel 31 emprega a alegoria cósmica do cedro paradisíaco para ilustrar o ciclo clássico de exaltação e queda dos impérios (húbris e nêmesis). Ao retratar as profundezas do Seol acolhendo a árvore abatida, o profeta desmistifica as pretensões ontológicas divinas da monarquia egípcia, estabelecendo que nenhuma grandeza biológica ou militar escapa à foice judicial do Criador.',
    life_application: 'Não permita que conquistas, projeção profissional ou posições de autoridade façam você perder a noção dos seus limites e da sua mortalidade. Conserve um espírito humilde e sensato, sabendo que a soberba antecede a ruína e que o verdadeiro valor reside na modéstia e no serviço a Deus.'
  },
  {
    book: 'Ezequiel',
    chapter: 32,
    section_order: 1,
    section_title: 'A Rede sobre o Dragão Fluvial e a Necrópole do Seol: O Funeral dos Impérios e o Fim das Armas de Terror',
    verse_range: '1-32',
    biblical_text: 'No décimo segundo ano, no décimo segundo mês, o Senhor ordena entoar elegia fúnebre por Faraó, comparado a um filhote de leão entre as nações e a um monstro no meio dos mares que turvava as águas e chafurdava com os pés nos ribeiros; o Senhor Deus afirma que estenderá sobre ele Sua rede com assembleia de muitos povos, arremessando-o em terra aberta para saciar aves e animais e manchar montanhas e vales com seu sangue; cobrirá os céus, escurecerá as estrelas, o sol e a lua no dia da sua destruição, estarrecendo muitos povos quando o relato de sua ruína alcançar terras distantes e o rei da Babilônia desembainhar a espada; dias depois, o profeta recebe a ordem de fazer descer Faraó e suas multidões às profundezas da terra com os povos valorosos; o texto descreve a sombria geografia do Seol onde os guerreiros imperiais jazem insepultos ao redor de suas sepulturas, os quais outrora espalharam terror na terra dos viventes: a Assíria e seu exército, Elão com suas armas, Meseque e Tubal com suas espadas postas sob as cabeças e a iniquidade sobre os ossos, e os príncipes de Edom e do norte com todos os sidônios; Faraó e sua multidão descerão no meio desses incircuncisos caídos à espada, contemplando o fim inglório daqueles que causavam pavor no mundo.',
    exposition: 'O capítulo 32 coroa a seção internacional com uma das mais impressionantes litanias escatológicas e fúnebres da literatura bíblica (o descenso ao Sheol). A revista militar no império das sombras reúne as maiores superpotências bélicas da história desprovidas de glória e rodeadas pela vergonha de seus crimes, desmantelando a mística da violência militar e afirmando o juízo inexorável de Deus sobre o terror terreno.',
    life_application: 'Compreenda a futilidade da violência, da intimidação e do poder abusivo, que deixam apenas vergonha e destruição como legado histórico. Busque edificar sua trajetória sobre valores de paz, retidão e integridade, cuja memória permanece viva e honrosa diante de Deus e dos homens.'
  },
  {
    book: 'Ezequiel',
    chapter: 33,
    section_order: 1,
    section_title: 'A Renovação do Atalaia e a Notícia da Queda de Sião: A Chegada do Fugitivo e o Cântico de Ouvir sem Praticar',
    verse_range: '1-33',
    biblical_text: 'A palavra do Senhor renova o chamado de Ezequiel como atalaia para a casa de Israel: o povo coloca a sentinela que vê a espada se aproximar e toca a trombeta; se quem ouvir não atentar, seu sangue será sobre a própria cabeça; se a sentinela vir o perigo e não tocar a trombeta, o sangue do povo será cobrado das suas mãos; o Senhor instrui o profeta a combater o desânimo dos que diziam definhar sob as suas transgressões: \'Tão certo como eu vivo, não tenho prazer na morte do ímpio, mas em que se converta do seu caminho e viva; convertei-vos dos vossos maus caminhos; pois por que haveis de morrer, ó casa de Israel?\'; reafirma que a retidão passada do justo não o salvará se ele cometer injustiça, nem a impiedade passada do pecador o condenará se ele se arrepender e restituir o penhor e a rapina; no décimo segundo ano, no décimo mês, aos cinco dias do mês, um fugitivo de Jerusalém chega a Ezequiel dizendo: \'Caiu a cidade!\'; na véspera da chegada do fugitivo, a mão do Senhor tocara Ezequiel e abrira a sua boca, cessando a mudez que lhe fora imposta; em seguida, o profeta desmascara os remanescentes que habitavam as ruínas de Sião dizendo que herdariam a terra como Abraão, advertindo que o homicídio e a idolatria impedirão tal herança; por fim, o Senhor desmascara os exilados que se sentam diante de Ezequiel para ouvir suas palavras: apreciam sua voz como quem escuta um cântico de amores tocado habilmente em instrumento musical, pois ouvem as palavras mas não as praticam, buscando unicamente seu próprio proveito financeiro.',
    exposition: 'Ezequiel 33 é a charneira axial de todo o livro. A chegada física do fugitivo confirmando a destruição de Jerusalém encerra o período de mudez profética e autentica cabalmente a veracidade das sentenças de Ezequiel; o enfoque transita do julgamento destruidor para a reconstrução comunitária, advertindo com rigor contra o consumo estético e diletante da mensagem sagrada desprovido de conversão ética prática.',
    life_application: 'Não seja apenas um admirador passivo ou ouvinte superficial de mensagens inspiradoras e valores éticos. Pratique no cotidiano as orientações corretas que você recebe, demonstrando coerência prática entre aquilo que você ouve e o modo como conduz a sua vida.'
  },
  {
    book: 'Ezequiel',
    chapter: 34,
    section_order: 1,
    section_title: 'O Julgamento dos Falsos Pastores e o Bom Pastor Prometido: O Cuidado das Ovelhas e o Pacto de Paz',
    verse_range: '1-31',
    biblical_text: 'A palavra do Senhor ordena profetizar contra os pastores de Israel: \'Ai dos pastores de Israel que se apascentam a si mesmos! Não devem os pastores apascentar o rebanho? Comeis a gordura, vestis-vos da lã e degolais as reses nutridas, mas não apascentais o rebanho; não fortalecestes a fraca, não curastes a enferma, não atastes a quebrada, não recolhestes a desgarrada nem buscastes a perdida; pelo contrário, dominais sobre elas com dureza e crueldade\'; por falta de pastores o rebanho foi disperso e serviu de alimento a todas as feras; o Senhor declara-se contra os pastores, retirará o rebanho de suas mãos e fará cessar a sua exploração; o próprio Deus proclama com ternura infinita: \'Eis que eu mesmo buscarei as minhas ovelhas e as procurarei; como o pastor procura o seu rebanho no dia em que está entre as suas ovelhas dispersas, assim procurarei as minhas ovelhas e as livrarei de todos os lugares por onde foram espalhadas no dia de nuvens e de escuridão\'; recolherá as ovelhas das nações, apascentará nos montes verdejantes de Israel e as fará repousar em pastos excelentes; julgará entre ovelha e ovelha, entre carneiros e bodes, confrontando as ovelhas gordas que pisavam as sobras do pasto e turvavam as águas límpidas com os pés prejudicando as fracas; Deus promete: \'Suscitarei sobre elas um pastor que as apascentará, o meu servo Davi; ele as apascentará e lhes servirá de pastor; e eu, o Senhor, serei o seu Deus, e o meu servo Davi será príncipe no meio delas\'; firmará com elas uma aliança de paz, afastará feras nocivas, enviará chuvas de bênçãos a seu tempo e quebrarás as amarras do jugo para que habitem em segurança.',
    exposition: 'Ezequiel 34 constitui o mais célebre tratado de teologia pastoral do Antigo Testamento. A denúncia da plutocracia religiosa e política que devorava a própria comunidade é contraposta à intervenção soberana de Javé como o Bom Pastor messiânico; a reintegração sob o novo governo davídico inaugura a aliança de paz (berit shalom), onde a justiça distributiva e a integridade do rebanho são restauradas sem exploração de classes.',
    life_application: 'Exerça liderança, responsabilidade no trabalho e convívio familiar com espírito de cuidado, zelo e proteção, nunca utilizando sua posição para tirar vantagens pessoais às custas dos outros. Seja um cuidador compassivo, ajudando os mais débeis e vulneráveis e promovendo harmonia e segurança.'
  },
  {
    book: 'Ezequiel',
    chapter: 35,
    section_order: 1,
    section_title: 'A Sentença contra o Monte Seir e o Ódio Perpétuo: O Deserto de Edom e a Vingança Vindicada',
    verse_range: '1-15',
    biblical_text: 'A palavra do Senhor ordena a Ezequiel voltar o rosto contra o monte Seir (Edom) e profetizar contra ele: Deus estenderá a mão contra Seir tornando-o assolação e espanto, reduzindo suas cidades a montões de ruínas; a razão do julgamento é fundamentada na sua postura histórica: \'Porquanto tiveste uma inimizade perpétua e entregaste os filhos de Israel à violência da espada no tempo da sua calamidade, no tempo do castigo final\'; por isso, o Senhor jura por Sua própria vida que destinará Edom ao sangue e o sangue o perseguirá; fará do monte Seir desolação extrema, exterminando dali quem passa e quem volta; seus montes e vales ficarão repletos de homens feridos à espada; além disso, desmascara a ganância edomita expressa em suas conversas arrogantes quando disseram: \'Estas duas nações e estas duas terras (Israel e Judá) serão minhas, e as possuiremos, ainda que o Senhor estivesse ali\'; o Criador ouviu todas as blasfêmias que proferiram contra os montes de Israel e declara que, enquanto toda a terra se alegra, Ele fará de Seir um deserto perpétuo, para que todos saibam que Ele é o Senhor.',
    exposition: 'O capítulo 35 desmonta a pretensão anexionista de Edom sobre o território sagrado desolado. O profeta diagnostica o \'ódio perpétuo\' como pecado estrutural contra a humanidade e contra a eleição divina; a afirmação crucial de que \'o Senhor estava ali\' (precursora do nome final da cidade em Ezequiel 48:35) estabelece a inviolabilidade ontológica da aliança: Deus nunca abandonou verdadeiramente o Seu povo, punindo a soberba que tentou lucrar com a disciplina histórica de Israel.',
    life_application: 'Não alimente rancores duradouros nem guarde sentimentos de vingança ou inimizade contra quem quer que seja. Respeite as dores alheias e afaste do coração qualquer desejo oportunista de lucrar com as dificuldades ou perdas do próximo.'
  },
  {
    book: 'Ezequiel',
    chapter: 36,
    section_order: 1,
    section_title: 'A Renovação dos Montes de Israel e o Coração de Carne: A Aspersão das Águas Puras e a Habitação do Espírito',
    verse_range: '1-38',
    biblical_text: 'Ordem para profetizar aos montes, colinas, ribeiros e vales de Israel que foram objeto de zombaria e pilhagem por parte das nações vizinhas; o Senhor declara com o fogo do Seu zelo que as colinas voltarão a produzir ramos, folhas e frutos abundantes para o Seu povo que está prestes a voltar; multiplicará homens e animais na terra e reconstruirá cidades desoladas, tratando a comunidade melhor do que nos seus princípios; o profeta lembra que quando Israel habitava em sua terra, contaminou-a com seus caminhos e suas obras idólatras derramando sangue, razão pela qual foram espalhados entre as nações; contudo, por onde andavam, profanavam o Santo Nome de Deus perante os povos, que diziam com desdém: \'Estes são o povo do Senhor e tiveram que sair da sua terra\'; o Senhor esclarece solenemente: \'Não é por amor de vós que eu faço isto, ó casa de Israel, mas pelo meu santo nome, que profanastes entre as nações\'; proclama o ápice da teologia da regeneração: \'Aspergirei água pura sobre vós e ficareis limpos; de todas as vossas imundícias e de todos os vossos ídolos vos purificarei. Dar-vos-ei um coração novo e porei dentro de vós um espírito novo; tirarei de vós o coração de pedra e vos darei um coração de carne. Porei dentro de vós o meu Espírito e farei que andeis nos meus estatutos e guardeis os meus juízos e os pratiqueis\'; promete fartura de trigo e frutos para que nunca mais sofram o opróbrio da fome; o povo lembrará dos seus maus caminhos passados com aversão de si mesmos; as nações vizinhas reconhecerão que o Senhor reconstruiu o que estava demolido, declarando que a terra outrora assolada tornou-se como o jardim do Éden; encerra afirmando que multiplicará os homens como rebanhos sagrados em dias de solenidades.',
    exposition: 'Ezequiel 36 é a contrapartida teológica e o clímax da regeneração pactual no Antigo Testamento, paralela à Nova Aliança de Jeremias 31. O motivo central é a santificação do Nome divino (kiddush Hashem) mediante a purificação escatológica: a remoção do endurecimento moral intrínseco (o coração de pedra) e a doação do Espírito interior capacitam ontologicamente a comunidade à obediência ética espontânea, transformando o solo desolado em um novo Éden histórico.',
    life_application: 'Acolha a transformação interior e o refrigério que procedem do perdão e da graça regeneradora de Deus. Permita que o Espírito transforme sensibilidades endurecidas em um coração compassivo, vivendo em novidade de vida, retidão ética e esperança renovada todos os dias.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 31 a 36 de Ezequiel...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Ezequiel' OR book = 'Ezequiel') AND chapter = ?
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
      console.log(`✓ Inserido Ezequiel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(ezequiel31_36Data);
  console.log(`Concluído com sucesso! ${ezequiel31_36Data.length} seções inseridas.`);
}

seed();
