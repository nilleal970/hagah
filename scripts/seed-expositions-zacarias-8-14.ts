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

const zacarias8_14Data: ExpositionSeed[] = [
  {
    book: 'Zacarias',
    chapter: 8,
    section_order: 1,
    section_title: 'A Restauração de Sião e os Jejuns Transformados em Festas: As Crianças nas Praças e as Nações Agarradas à Orla',
    verse_range: '1-23',
    biblical_text: 'A palavra do Senhor dos Exércitos vem declarando grande zelo e ciúme ardente por Sião; o Senhor afirma que voltará para Sião e habitará no meio de Jerusalém, sendo a cidade chamada Cidade da Verdade e o monte do Senhor Monte Santo; velhos e velhas se assentarão novamente nas praças de Jerusalém apoiados em seus bordões pela longevidade dos dias, e as ruas da cidade ficarão repletas de meninos e meninas brincando em segurança; ainda que isso pareça impossível aos olhos do remanescente naqueles dias, não é impossível aos olhos do Senhor dos Exércitos; Deus resgatará Seu povo das terras do oriente e do ocidente, trazendo-os para habitarem em fidelidade e justiça; encoraja as mãos que ouvem as palavras dos profetas na reconstrução do templo, contrastando o passado de insegurança e hostilidade mútua com o presente de semente de paz, em que a videira dará o seu fruto e os céus o seu orvalho; ordena que falem a verdade cada um ao seu próximo, julguem com justiça nos seus tribunais e não maquinem o mal nem amem juramento falso; em seguida, o Senhor anuncia que os jejuns fúnebres do quarto, quinto, sétimo e décimo meses serão convertidos para a casa de Judá em regozijo, júbilo e festas solenes de alegria, amando eles a verdade e a paz; povos de muitas cidades virão buscar o favor do Senhor em Jerusalém, culminando no célebre quadro escatológico: dez homens de todas as línguas das nações segurarão na orla da veste de um judeu dizendo: \'Iremos convosco, porque temos ouvido que Deus está convosco\'.',
    exposition: 'Zacarias 8 inaugura a transição das visões simbólicas para a proclamação oracular da teologia da paz (Shalom) messiânica. A imagem idílica da convivência intergeracional nas praças públicas expressa a pacificação sociopolítica definitiva; a reconfiguração litúrgica que transmuta os quatro jejuns do luto exílico em festivais de gratidão celebra a reversão da maldição histórica, enquanto a romaria dos gentios agarrados à orla da veste do povo de Deus projeta o universalismo centrípeto da fé monoteísta.',
    life_application: 'Pratique a verdade, a paz e a integridade em todas as suas relações familiares e comunitárias, banindo a hostilidade e o rancor. Confie na capacidade acolhedora de Deus para transformar períodos de luto e angústia em motivos de profunda alegria e celebração com o próximo.'
  },
  {
    book: 'Zacarias',
    chapter: 9,
    section_order: 1,
    section_title: 'O Juízo sobre as Nações Vizinhas e o Rei Humilde no Jumentinho: A Libertação dos Prisioneiros e as Armas Quebradas',
    verse_range: '1-17',
    biblical_text: 'Sentença do Senhor sobre a terra de Hadraque e Damasco, pois os olhos de toda a humanidade estão voltados para o Senhor; o juízo alcança Hamate, Tiro e Sidom, que construíram fortalezas acumulando prata como pó e ouro fino como a lama das ruas, mas o Senhor as despojará lançando seu poderio no mar e consumindo-as no fogo; Ascalom, Gaza, Ecrom e Asdode verão com tremor e perderão suas esperanças e seus reis, limpando Deus o sangue de suas bocas e suas abominações para que os sobreviventes pertençam ao Senhor como chefes em Judá; o Senhor acampará ao redor da Sua Casa como guarda militar para que nenhum opressor passe mais por ela; em seguida, ecoa o célebre brado de júbilo messiânico: \'Alegra-te muito, ó filha de Sião; exulta, ó filha de Jerusalém; eis que o teu rei virá a ti, justo e salvador, humilde, e montado sobre um jumento, sobre um jumentinho, filho de jumenta\'; o Senhor extirpará os carros de guerra de Efraim e os cavalos bélicos de Jerusalém, o arco de batalha será quebrado e Ele anunciará paz universal às nações, dominando de mar a mar e desde o rio até aos confins da terra; pelo sangue da Sua aliança libertará os prisioneiros da cova sem água, chamando os presos de esperança a retornarem à fortaleza com promessa de restituição em dobro; usará Judá como Seu arco e Efraim como flecha, aparecendo sobre eles com flechas como relâmpagos e trombetas divinas, protegendo-os e coroando-os como pedras de diadema reluzindo na Sua terra sob a fecundidade do trigo e do mosto.',
    exposition: 'Zacarias 9 articula uma das mais monumentais profecias cristológicas e geopolíticas de todo o Antigo Testamento. A pacificação da costa sírio-palestina prepara o cenário para a epifania do Monarca messiânico, cuja autoridade desmistifica o aparato bélico dos impérios mundiais ao cavalgar com mansidão sobre a cria de uma jumenta; o sangue da aliança atua como fiador da libertação ontológica dos cativos e o desarmamento universal das nações assenta o reino eterno da justiça.',
    life_application: 'Não confunda força e autoridade autêntica com agressividade, opressão ou exibição de poder. Aprenda com a humildade e a mansidão do verdadeiro modelo de liderança, buscando promover a paz, a reconciliação e a restauração de vidas com atitudes nobres e desarmadas.'
  },
  {
    book: 'Zacarias',
    chapter: 10,
    section_order: 1,
    section_title: 'A Chuva Serôdia e o Resgate do Rebanho Desgarrado: A Fortaleza de Efraim e o Retorno Triunfal das Nações',
    verse_range: '1-12',
    biblical_text: 'O profeta conclama o povo a pedir chuva ao Senhor no tempo da chuva serôdia, pois o Senhor faz os relâmpagos, dá chuvas abundantes e erva no campo a cada um; denuncia que os ídolos domésticos falaram vaidade, os adivinhos viram mentiras e contaram sonhos vãos dando consolos ilusórios, razão pela qual o povo vaga errante e aflito como ovelhas que não têm pastor; a ira de Deus acende-se contra os falsos pastores e Ele castigará os bodes guias, pois o Senhor dos Exércitos visita com carinho o Seu rebanho, a casa de Judá, e os transforma no Seu cavalo majestoso na peleja; de Judá sairá a pedra de esquina, a estaca da tenda, o arco de batalha e todo líder governante; lutarão como valentes pisando a lama das ruas na batalha porque o Senhor está com eles, envergonhando os cavaleiros inimigos; fortalecerá a casa de Judá e salvará a casa de José, fazendo-os voltar com plena compaixão como se nunca os tivesse rejeitado; os de Efraim serão como valentes e o seu coração se alegrará como pelo vinho, regozijando-se seus filhos no Senhor; Deus lhes assobiará e os congregará porque os resgatou, multiplicando-os grandemente; semeou-os entre os povos, mas em terras longínquas lembrar-se-ão d\'Ele e voltarão com seus filhos; trará os dispersos do Egito e da Assíria, assentando-os em Gileade e no Líbano até faltar lugar para eles; o Senhor passará pelo mar da angústia ferindo as ondas do mar, secando as profundezas do rio Nilo, abatendo a soberba da Assíria e retirando o cetro do Egito; e os fortalecerá no Senhor, andando eles para lá e para cá no Seu nome.',
    exposition: 'O capítulo 10 constrói a teologia da regeneração pastoral e militar do povo disperso. A desqualificação dos oráculos mágicos e dos pastores venais transfere a condução da história para Javé, que transforma o rebanho vulnerável em quadriga triunfal; a restauração abrange tanto o Reino do Sul quanto o remanescente exilado de Efraim (Reino do Norte), reeditando os prodígios do Êxodo e da travessia dos mares para refundar a identidade nacional na soberania exclusiva do Nome divino.',
    life_application: 'Busque orientação, amparo e sustento unicamente em Deus e na verdade, rejeitando superstições vazias, conselhos desonestos ou promessas fáceis. Mantenha a confiança de que o Senhor pode renovar as suas forças e capacitar a sua caminhada, mesmo após longos períodos de dispersão, desgaste ou desânimo.'
  },
  {
    book: 'Zacarias',
    chapter: 11,
    section_order: 1,
    section_title: 'O Lamento dos Cedros e as Trinta Moedas de Prata: As Duas Varas Quebradas e a Ruína do Pastor Insensato',
    verse_range: '1-17',
    biblical_text: 'O capítulo abre com dramático lamento poético ordenando ao Líbano abrir suas portas para que o fogo devore seus cedros, gemendo o cipreste pela queda do cedro nobre e uivando os carvalhos de Basã pela devastação da floresta impenetrável; uivam os pastores porque a sua glória foi assolada e rugem os leões pela devastação das matas do Jordão; o Senhor ordena ao profeta encenar um ministério profético: \'Apascenta o rebanho destinado à matança\', cujos compradores o matam sem serem punidos e cujos vendedores dizem: \'Bendito seja o Senhor, enriqueci!\', sem que os pastores tenham compaixão; Deus não mais poupará os moradores da terra, entregando cada um à mão do seu próximo e do seu rei; o profeta toma para si duas varas pastorais: a uma chama \'Graça\' (Favor) e à outra chama \'União\' (Vínculos), apascentando as ovelhas desamparadas; em um mês extirpa três maus pastores, mas sua alma impacienta-se com o rebanho e a alma das ovelhas ganha aversão a ele; quebra a primeira vara, Graça, para invalidar a aliança firmada com todos os povos; as pobres do rebanho que o observavam reconhecem que aquilo era a palavra do Senhor; o profeta desafia os líderes a darem o seu salário: \'Se vos parece bem, dai-me o meu salário; e, se não, deixai-o\'; pesam-lhe como salário a insignificante soma de trinta moedas de prata; o Senhor diz com ironia soberana: \'Arroja-o ao oleiro, esse belo preço em que fui avaliado por eles!\'; o profeta toma as trinta moedas de prata e as arroja ao oleiro na Casa do Senhor; em seguida quebra a segunda vara, União, rompendo a irmandade entre Judá e Israel; o Senhor ordena-lhe tomar os apetrechos de um pastor insensato, anunciando que suscitará na terra um pastor que não cuidará das ovelhas desgarradas, não buscará as perdidas, não curará as feridas nem alimentará as sãs, mas comerá a carne das gordas arrancando-lhes as unhas; sela com a condenação final: \'Ai do pastor inútil, que abandona o rebanho! A espada cairá sobre o seu braço e sobre o seu olho direito; o seu braço ficará completamente mirrado, e o seu olho direito totalmente escurecido\'.',
    exposition: 'Zacarias 11 atinge o vértice trágico do drama pastoral profético. A encenação das duas varas e a pesagem insultuosa de trinta moedas de prata (preço legal de indenização por um escravo ferido em Êxodo 21) revelam a degradação ética da liderança teocrática que avalia a graça divina como mercadoria vil; o lançamento das moedas na Casa do Senhor prefigura a traição messiânica no Novo Testamento, enquanto a advertência final contra o pastor predatório sentencia os dirigentes tiranos ao desamparo e à cegueira judicial.',
    life_application: 'Valorize com respeito sincero as pessoas que cuidam do seu bem-estar e exercem liderança legítima com amor e integridade. Fuja da ingratidão, da ambição desmedida e da manipulação utilitarista das relações humanas, lembrando que atitudes cruéis trazem consequências severas sobre a própria consciência e destino.'
  },
  {
    book: 'Zacarias',
    chapter: 12,
    section_order: 1,
    section_title: 'O Cálice de Atordoamento para as Nações e o Pranto pelo Traspassado: O Espírito de Graça e a Lamentação Familiar',
    verse_range: '1-14',
    biblical_text: 'Sentença da palavra do Senhor acerca de Israel, proferida pelo Senhor que estende os céus, funda a terra e forma o espírito do homem dentro dele; Deus anuncia que fará de Jerusalém um cálice de atordoamento para todos os povos circunvizinhos durante o cerco contra Judá e Jerusalém; naquele dia fará da cidade santa uma pedra pesada para todas as nações: todos os que a erguerem se ferirão gravemente, ainda que se ajuntem contra ela todas as nações da terra; Deus ferirá os cavalos inimigos de espanto e os cavaleiros de loucura, mantendo os olhos abertos sobre a casa de Judá; os líderes de Judá reconhecerão no íntimo que a força dos habitantes de Jerusalém reside no Senhor dos Exércitos, seu Deus; os príncipes serão como braseiro aceso debaixo da lenha consumindo os povos ao redor, enquanto Jerusalém permanecerá firme no seu lugar; o Senhor salvará primeiramente as tendas de Judá para que a glória da casa de Davi não se engrandeça sobre o restante; naquele dia o Senhor defenderá os moradores de Jerusalém de modo que o mais fraco entre eles será valoroso como Davi, e a casa de Davi será como Deus, como o anjo do Senhor diante deles; Deus buscará destruir todas as nações que atacarem a cidade; em seguida, desdobra a profecia de arrependimento escatológico: \'E sobre a casa de Davi e sobre os habitantes de Jerusalém derramarei o Espírito de graça e de súplicas; e olharão para mim, a quem traspassaram; e prantearão por ele como quem pranteia pelo filho unigênito; e chorarão amargamente por ele como se chora amargamente pelo primogênito\'; haverá grande luto em Jerusalém comparável ao luto de Hadade-Rimom no vale de Megido, pranteando a terra em famílias separadas: a família da casa de Davi à parte e suas mulheres à parte, a família da casa de Natã, a família da casa de Levi, a família de Simei e todas as demais famílias com suas mulheres separadamente em quebrantamento íntimo.',
    exposition: 'Zacarias 12 formula a invulnerabilidade escatológica de Sião sustentada na intervenção direta do Criador dos espíritos humanos. A transformação da cidade em pedra de tropeço cósmica converge para o clímax da efusão pneumatológica: o derramamento do \'Espírito de graça e súplicas\' desencadeia o arrependimento salvífico perante o Messias corporativamente traspassado; a lamentação individual e familiar desarticula qualquer hipocrisia coletiva, inaugurando uma nova economia de redenção fundada na comoção penitencial perante o amor sofredor de Javé.',
    life_application: 'Aproxime-se de Deus com coração sensível e aberto à ação regeneradora do Seu Espírito, reconhecendo erros com humildade e quebrantamento genuíno. Deixe que o amor e os sacrifícios feitos em seu favor toquem sua consciência, transformando sua dor em maturidade, integridade e devoção sincera.'
  },
  {
    book: 'Zacarias',
    chapter: 13,
    section_order: 1,
    section_title: 'A Fonte Aberta contra o Pecado e a Espada contra o Meu Companheiro: O Terço Refinado no Fogo e a Aliança do Povo',
    verse_range: '1-9',
    biblical_text: 'Naquele dia haverá uma fonte aberta para a casa de Davi e para os habitantes de Jerusalém, para purificação do pecado e da impureza; o Senhor dos Exércitos promete desarraigar da terra os nomes dos ídolos para que nunca mais sejam lembrados, e expulsará da terra tanto os falsos profetas quanto o espírito de imundícia; se alguém ainda insistir em profetizar mentiras, seus próprios pais que o geraram lhe dirão que não deve viver e o traspassarão pela sua falsa mensagem; os profetas envergonhar-se-ão de suas visões, recusando vestir mantos rústicos de pelos para enganar, afirmando cada um ser lavrador e servo desde a juventude; se alguém lhe perguntar sobre feridas em suas mãos, responderá com embaraço tê-las recebido na casa de seus amigos; em seguida, ergue-se o sublime decreto soberano: \'Ó espada, ergue-te contra o meu Pastor e contra o Homem que é o meu companheiro, diz o Senhor dos Exércitos; fere o pastor, e as ovelhas ficarão dispersas; mas volverei a minha mão para os pequeninos\'; o Senhor declara que em toda a terra duas partes serão exterminadas e perecerão, mas a terceira parte restará nela; Deus introduzirá a terceira parte no fogo, refinando-os como se refina a prata e provando-os como se prova o ouro; esse remanescente invocará o nome do Senhor e Ele o ouvirá; Deus proclamará solenemente: \'Ele é o meu povo\'; e o povo responderá em uníssono de consagração: \'O Senhor é o meu Deus\'.',
    exposition: 'O capítulo 13 encadeia a ablução da fonte sacerdotal escatológica à teologia do sacrifício vicário. A erradicação radical dos ídolos e da pseudoprofecia limpa o horizonte cúltico para a ação da espada divina convocada contra o \'Homem companheiro de Deus\' (Gever Amiti — indicando misteriosa paridade ontológica com o Eterno); a dispersão do rebanho após a morte do Pastor introduz a purificação do remanescente fiel, cuja provação no crisol forja a consumação definitiva da fórmula pactual eterna.',
    life_application: 'Aceite as fases de teste, disciplina e provação na vida como oportunidades providentes de purificação e fortalecimento de seu caráter. Confie que o Senhor conduz você através das dificuldades para que sua fé resplandeça com firmeza e autenticidade, sustentado pela certeza de pertencer a Deus.'
  },
  {
    book: 'Zacarias',
    chapter: 14,
    section_order: 1,
    section_title: 'O Dia do Senhor e a Fenda no Monte das Oliveiras: As Águas Vivas de Jerusalém e a Santidade nas Campainhas dos Cavalos',
    verse_range: '1-21',
    biblical_text: 'Eis que vem o Dia do Senhor em que os teus despojos serão repartidos no meio de ti; Deus congregará todas as nações para a peleja contra Jerusalém: a cidade será tomada, as casas saqueadas, as mulheres desonradas e metade da cidade irá para o cativeiro, mas o restante do povo não será desarraigado; então o Senhor sairá e pelejará contra essas nações como no dia da batalha; naquele dia os Seus pés estarão sobre o monte das Oliveiras, que está defronte de Jerusalém para o oriente; o monte das Oliveiras fender-se-á pelo meio formando um vale enorme com metade do monte afastando-se para o norte e metade para o sul; fugirão pelo vale dos montes até Azel como fugiram do terremoto nos dias de Uzias, rei de Judá; virá o Senhor Deus e todos os santos com Ele; naquele dia singular, conhecido somente do Senhor, não haverá luz clara nem escuridão espessa, mas ao entardecer haverá luz resplandecente; correrão de Jerusalém águas vivas, metade para o mar oriental (Morto) e metade para o mar ocidental (Mediterrâneo), fluindo tanto no verão quanto no inverno; e proclama a soberania universal definitiva: \'E o Senhor será Rei sobre toda a terra; naquele dia um só será o Senhor, e um só será o seu nome\'; toda a terra ao redor será transformada em planície desde Geba até Rimom, enquanto Jerusalém será exaltada e habitada no seu lugar em segurança perene sem mais maldição; praga terrível ferirá as nações atacantes consumindo suas carnes, olhos e línguas enquanto estiverem de pé, com grande confusão do Senhor entre eles; a riqueza das nações ao redor (ouro, prata e vestes) será ajuntada em grande fartura; todos os sobreviventes das nações subirão anualmente a Jerusalém para adorar o Rei, o Senhor dos Exércitos, e celebrar a Festa dos Tabernáculos; a família que não subir sofrerá ausência de chuva e praga; e o livro encerra com a consagração absoluta de toda a vida quotidiana: até sobre as campainhas dos cavalos estará gravado \'Santidade ao Senhor\', as panelas na Casa de Deus serão sagradas como as bacias do altar, e toda panela em Jerusalém e Judá será consagrada de tal modo que todos os que oferecerem sacrifícios as usarão, não havendo mais mercador ou negociante profano na Casa do Senhor dos Exércitos.',
    exposition: 'Zacarias 14 conclui a profecia com a grande apoteose cósmica da escatologia bíblica. A teofania no monte das Oliveiras, a drenagem fluvial vivificante que sana os mares estéreis e a unificação monoteísta universal (\'o Senhor será Rei e o Seu nome um só\') coroam a vitória sobre o caos histórico; a abolição da fronteira entre o sacro e o profano (onde até os arreios dos animais e utensílios culinários ostentam a insígnia sacerdotal Qodesh l\'Yahweh) atesta a consagração total e perene da criação redimida sob o reinado soberano do Altíssimo.',
    life_application: 'Viva todas as áreas de sua vida cotidiana — trabalho, lar, finanças e relacionamentos — com reverência, dignidade e propósito sagrado. Conserve a convicção serena de que a história caminha para o triunfo definitivo da justiça e do amor de Deus, dedicando seus talentos para servir ao próximo e honrar ao Criador.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Zacarias 8-14...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'zacarias' OR 
      book = 'Zacarias'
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

  runTransaction(zacarias8_14Data);
  console.log(`Concluído com sucesso! ${zacarias8_14Data.length} seções inseridas.`);
}

seed();
