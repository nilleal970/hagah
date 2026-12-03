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

const mateusData: ExpositionSeed[] = [
  {
    book: 'Mateus',
    chapter: 1,
    section_order: 1,
    section_title: 'A Genealogia Messiânica e o Nascimento Virginal: A Linhagem da Promessa e o Cumprimento do Emanuel',
    verse_range: '1-25',
    biblical_text: 'Registo da ascendência de Jesus Cristo, descendente de David e de Abraão; divisão genealógica estruturada em três épocas de catorze gerações: desde as origens patriarcais até ao reinado davídico, a transição monárquica até à deportação para a Babilónia, e a restauração pós-exílica até à conceção de Jesus; destaca a inclusão singular de figuras femininas com trajetórias atípicas na linhagem pactual (Tamar, Raabe, Rute e a mulher de Urias); relata a situação de noivado entre Maria e José e a descoberta da conceção sobrenatural sem intervenção humana, operada pelo Espírito Santo; a postura justa e piedosa de José ao planear repudiá-la discretamente para evitar escândalo público; a intervenção angelical num sonho que desfaz os receios de José, revelando a missão soteriológica do infante com a designação do nome Jesus, o qual salvará a comunidade dos seus pecados; cumprimento da profecia de Isaías acerca da virgem grávida gerando o Emanuel, Deus connosco; prontidão obediente de José ao acolher Maria sob o seu teto e assumir a paternidade legal do recém-nascido.',
    exposition: 'Mateus 1 ancora a identidade cristológica na história da aliança de Israel. A arquitetura genealógica atesta que Jesus é o legítimo herdeiro do trono de David e o cumpridor do pacto abraâmico, acolhendo na linhagem régia a soberania graciosa que supera convenções humanas; a conceção virginal e o nome Emanuel afirmam a iniciativa divina absoluta na encarnação, inaugurando a presença definitiva e reconciliadora de Deus no meio da humanidade.',
    life_application: 'Aprenda com a postura compreensiva, nobre e obediente de José ao lidar com situações complexas e incompreendidas no primeiro momento. Acolha os propósitos de Deus com confiança interior, compreendendo que a presença consoladora do Emanuel sustenta os seus passos mesmo diante de caminhos imprevistos.'
  },
  {
    book: 'Mateus',
    chapter: 2,
    section_order: 1,
    section_title: 'A Visita dos Sábios do Oriente e o Furor de Herodes: A Fuga Protetora e o Retorno a Nazaré',
    verse_range: '1-23',
    biblical_text: 'Nascimento de Jesus em Belém da Judeia no período do rei Herodes; chegada de magos vindos do Oriente a Jerusalém indagando sobre o recém-nascido Rei dos judeus cuja estrela contemplaram nos céus; a inquietação profunda de Herodes e a agitação generalizada na capital; convocação dos chefes dos sacerdotes e escribas para mapear a localidade prescrita na profecia de Miqueias, que aponta a pequena Belém como berço do Guia e Pastor do povo; a conspiração velada de Herodes instruindo os magos a notificá-lo sob o falso pretexto de prestar culto; a condução astronómica dos magos até à residência do menino; a adoração humilde dos visitantes com entrega de oferendas nobres: ouro, incenso e mirra; o aviso divino em sonho orientando os magos a regressarem por itinerário alternativo; o aviso celestial a José para fugir com urgência de noite para o Egito salvaguardando a criança da matança iminente; o massacre brutal dos meninos de tenra idade em Belém ordenado pelo monarca furioso, evocando a voz de choro e lamento de Raquel; a morte de Herodes e a instrução angelical para o regresso à terra de Israel; a cautela perante o governo de Arquelau e a retirada estratégica para a região da Galileia, estabelecendo residência na povoação de Nazaré para cumprimento do testemunho profético.',
    exposition: 'O capítulo 2 contrapõe o reconhecimento reverente de sábios estrangeiros à hostilidade tirânica do poder político opressor. A trajetória do menino perseguido reatualiza a própria experiência do êxodo de Israel e a preservação de Moisés diante dos decretos homicidas do império; os tesouros oferecidos prenunciam a dignidade régia, sacerdotal e sacrificial do Salvador, confirmando que a providência celestial conduz a história acima das manobras totalitárias dos déspotas terrenos.',
    life_application: 'Mantenha a disposição sincera para reconhecer valores verdadeiros e prestar a sua admiração e respeito a propósitos nobres, a exemplo dos sábios que viajaram de longe. Seja vigilante na proteção da integridade dos seus princípios perante investidas hostis, confiando no amparo prudente que abre rotas seguras em tempos adversos.'
  },
  {
    book: 'Mateus',
    chapter: 3,
    section_order: 1,
    section_title: 'A Mensagem no Deserto e o Batismo no Jordão: O Machado na Raiz e a Voz Celestial',
    verse_range: '1-17',
    biblical_text: 'Atuação ministerial de João Batista no deserto da Judeia conclamando a comunidade ao arrependimento radical perante a proximidade do Reino dos Céus; identificação do arauto com a profecia de Isaías que conclama a preparar o caminho reto e desimpedido do Senhor no deserto; hábitos e vestimentas austeras de João compostas por pelos de camelo, cinto de couro, gafanhotos e mel silvestre; fluxo contínuo de multidões de Jerusalém, de toda a Judeia e das margens do Jordão confessando desvios e descendo às águas batismais; repreensão severa aos fariseus e saduceus que acorriam aos ritos exteriores, advertindo sobre a futilidade de apoiar a segurança em linhagens ancestrais abraâmicas desprovidas de frutos autênticos de conversão; o machado já posto à raiz de toda árvore infrutífera sentenciada ao fogo purificador; contraste entre o batismo de água e o advento do Mais Forte cujas sandálias o arauto se julga indigno de carregar, o qual batizará com o Espírito Santo e com fogo separando na eira o trigo bom da palha miúda; chegada de Jesus da Galileia até ao Jordão para ser batizado por João; a hesitação do profeta precursor e a firme resposta de Jesus estabelecendo que cumpria cumprir toda a justiça moral; submersão nas águas e abertura imediata dos céus com a descida suave do Espírito Santo em forma corpórea de pomba, coroada pela solene voz paternal do trono eterno afirmando o Seu Filho muito amado e o Seu pleno deleite.',
    exposition: 'Mateus 3 demarca a transição da antiga aliança profética para a irrupção da era messiânica. A exigência batismal desconstrói privilégios genealógicos herdados e reclama autenticidade ética visível nas ações cotidianas; a submissão voluntária de Jesus ao batismo de arrependimento expressa a Sua solidariedade vicária para com o género humano em cumprimento de toda a justiça salvífica, selada pela primeira teofania trinitária do Novo Testamento.',
    life_application: 'Não confie em heranças formais, privilégios familiares ou aparências externas de piedade, mas manifeste transformações genuínas através de atitudes concretas de retidão e serviço. Viva com integridade e humildade, sabendo que a autenticidade interior perante a consciência e perante Deus é o único fundamento duradouro.'
  },
  {
    book: 'Mateus',
    chapter: 4,
    section_order: 1,
    section_title: 'A Provocação no Deserto e o Início da Missão na Galileia: As Escrituras Empunhadas e a Vocação dos Apóstolos',
    verse_range: '1-25',
    biblical_text: 'Condução de Jesus pelo Espírito Santo ao deserto árido para ser submetido à provação pelo acusador; jejum rigoroso durante quarenta dias e quarenta noites culminando em exaustão física e fome; aproximação do adversário desafiando a Sua filiação a transformar pedras em pães, recebendo a réplica de que o ser humano não vive apenas de alimento material, mas de toda a palavra que brota da boca de Deus; transporte simbólico ao pináculo do templo sagrado para um salto espetacular com citações bíblicas distorcidas sobre proteção angelical, sendo refutado com o preceito de não pôr o Senhor à prova; transporte a um monte altíssimo com a exibição fascinante dos reinos do cosmos e sua magnificência sob a exigência de prostração idólatra, confrontado de forma definitiva com a ordem de venerar e servir exclusivamente ao Criador; retirada do tentador e assistência angelical restauradora; aprisionamento de João Batista e migração de Jesus para Cafarnaum às margens do mar, concretizando a profecia da luz radiante sobre o povo assentado nas trevas de Zebulom e Naftali; início da pregação itinerante proclamando a conversão perante a iminência do Reino; chamamento imediato dos irmãos pescadores Simão Pedro e André, e em seguida dos filhos de Zebedeu, Tiago e João, que abandonam redes, barcos e laços profissionais para se tornarem pescadores de vidas; circulação dinâmica por toda a Galileia instruindo nas sinagogas, proclamando as boas-novas e curando enfermidades e aflições físicas, atraindo multidões de diversas regiões vizinhas.',
    exposition: 'O capítulo 4 recapitula a trajetória de provação dos quarenta anos de Israel no deserto, demonstrando a perfeita fidelidade de Jesus onde a comunidade outrora fraquejara. A refutação tríplice das seduções do apetite sensível, da presunção mágica e do poder político hegemónico consagra a autoridade incontestável da revelação bíblica; a instalação ministerial na Galileia marginalizada inicia a evangelização inclusiva e capacita os primeiros cooperadores para uma vocação transformadora.',
    life_application: 'Aprenda a fundamentar os seus valores éticos na sabedoria da verdade quando enfrentar pressões para obter atalhos desonestos, fama fácil ou poder abusivo. Mantenha a clareza de propósito e a prontidão para responder a chamados que exijam desprendimento e dedicação ao bem-estar da comunidade.'
  },
  {
    book: 'Mateus',
    chapter: 5,
    section_order: 1,
    section_title: 'O Sermão da Montanha e as Bem-Aventuranças: A Justiça que Supera a Hipocrisia e a Radicais Exigências do Amor',
    verse_range: '1-48',
    biblical_text: 'Abertura solene do ensinamento magistral no cume da colina perante os discípulos e a congregação; proclamação das Bem-aventuranças aos humildes de espírito, aos que pranteiam, aos mansos pacificadores, aos famintos e sedentos de retidão, aos misericordiosos compassivos, aos limpos de coração e aos perseguidos pela fidelidade ética, assegurando a herança plena do Reino e o consolo divino; caracterização da comunidade como o sal conservador e purificador da terra e a luz que resplandece sobre o candelabro iluminando as ações nobres perante a sociedade; afirmação cabal de que a Sua missão não visa demolir a Lei nem os Profetas, mas levá-los à sua máxima plenitude; advertência solene de que a justiça dos Seus seguidores deve superar em qualidade o formalismo ritual dos escribas e fariseus; introdução das antíteses estruturais da retidão superior: ultrapassa a proibição do homicídio para condenar o rancor homicida da cólera interior e o desprezo verbal contra o irmão, exigindo a reconciliação urgente antes de qualquer entrega litúrgica no altar; estende a interdição do adultério à cobiça lasciva do olhar interior, apelando à disciplina radical que corta ocasiões de tropeço; proíbe a leviandade do divórcio caprichoso; desfaz juramentos evasivos exigindo que a fala se resuma a um sim verdadeiro ou a um não sincero; supera a lei retributiva da desforra proporcional ensinando a suportar ultrajes sem violência, caminhar a milha extra e acolher o pedinte; e coroa o discurso com o mandamento mais desafiador: o amor dedicado aos próprios adversários e a oração pelos perseguidores, imitando a perfeição da generosidade paternal do Criador que faz o Seu sol brilhar indistintamente sobre maus e bons.',
    exposition: 'Mateus 5 constitui a magna carta da ética cristã neotestamentária. Ao contrastar a casuística superficial com as raízes ontológicas das intenções do coração, Jesus reinterpreta a Torá desmantelando o legalismo hipócrita; a exigência de amar os próprios perseguidores transcende a reciprocidade natural dos laços humanos, apresentando a perfeição não como rigorismo ascético, mas como misericórdia incondicional modelada pelo caráter universal do Pai celeste.',
    life_application: 'Não se limite a cumprir regras exteriores enquanto abriga ressentimentos, duplicidade ou julgamentos severos na intimidade da mente. Pratique a gentileza ativa, a transparência absoluta no diálogo e a capacidade de retribuir hostilidades com generosidade e reconciliação sincera.'
  },
  {
    book: 'Mateus',
    chapter: 6,
    section_order: 1,
    section_title: 'A Devoção sem Máscaras e o Padrão da Oração: O Tesouro Verdadeiro e o Alívio da Ansiedade Diária',
    verse_range: '1-34',
    biblical_text: 'Advertência contundente contra a encenação da piedade espiritual com o objetivo vaidoso de colher aprovação e aplausos sociais; na doação de donativos solidários, interdição do uso de trombetas teatrais nas ruas, prescrevendo que a mão esquerda desconheça a generosidade da mão direita; no exercício da oração, rejeição do exibicionismo nas esquinas públicas e da repetição mecânica de fórmulas vazias dos pagãos, instruindo o recolhimento discreto no quarto secreto onde a comunicação filial é contemplada pelo Pai; oferta da oração modelo estruturada na santificação do Nome divino, na chegada do Reino da retidão, na submissão à vontade celestial, na súplica pelo sustento diário do pão, no perdão das faltas condicionado à disposição de perdoar aos devedores, e na libertação do mal; no jejum, ordem de perfumar a cabeça e lavar o rosto para não transparecer a mortificação física aos homens; exortação a não concentrar energias no acúmulo de bens vulneráveis à traça, à corrosão e ao roubo humano, mas a reunir depósitos morais e imateriais nos céus, pois onde reside o tesouro ali se fixará o coração; a lucidez do olhar como lâmpada de toda a vida interior; a impossibilidade de lealdade dividida entre o serviço a Deus e o culto à riqueza opressora (Mamon); e o sublime apelo contra a ansiedade corrosiva acerca da alimentação, da bebida e das vestimentas, apontando para o cuidado providencial dispensado às aves do céu e a beleza dos lírios do campo que superam o fausto de Salomão, concluindo com o imperativo libertador: \'Buscai, pois, em primeiro lugar o reino de Deus e a sua justiça, e todas estas coisas vos serão acrescentadas; não vos inquieteis pelo dia de amanhã, pois o amanhã trará as suas próprias preocupações; basta a cada dia o seu próprio mal\'.',
    exposition: 'O capítulo 6 direciona o escalpelo da autenticidade para o núcleo da vida devocional e económica da comunidade. A desconstrução da vaidade religiosa afirma o valor ontológico do recôndito em detrimento da aprovação pública; a denúncia da tirania do dinheiro desfaz a falsa ilusão de segurança terrena, substituindo a angústia paralisante pela fé serena na providência compassiva do Pai que liberta o ser humano para a busca prioritária da justiça do Reino no presente.',
    life_application: 'Realize as suas boas ações e a sua busca espiritual com discrição e pureza de motivação, sem ansiar pelo reconhecimento alheio. Liberte o seu coração da preocupação sufocante com o amanhã, dedicando-se a viver o dia de hoje com diligência, integridade e gratidão pelas dádivas da providência.'
  },
  {
    book: 'Mateus',
    chapter: 7,
    section_order: 1,
    section_title: 'O Julgamento Compassivo e a Construção sobre a Rocha: A Regra de Ouro e os Frutos que Revelam a Árvore',
    verse_range: '1-29',
    biblical_text: 'Interdição expressa da condenação inquisitorial e arrogante do próximo, enunciando a lei da reciprocidade na medida em que julgamos; a metáfora cortante do indivíduo que tenta extrair uma minúscula palha do olho alheio mantendo uma enorme trave que lhe veda a própria visão; o cuidado prudente para não atirar pérolas e valores santos perante condutas destrutivas que os espezinham; a exortação à perseverança contínua nas atitudes de pedir, procurar e bater, ancorada na convicção paternal de que nenhum pai humano oferece pedras ao filho que suplica pão, muito menos o Criador negará bênçãos excelentes aos que solicitam com fé; formulação da máxima universal da conduta ética, a chamada Regra de Ouro: \'Tudo o que quereis que os homens vos façam, fazei-lho também vós a eles, porque esta é a Lei e os Profetas\'; apelo ao ingresso pela porta estreita e o caminho apertado que conduz à plenitude vital, contrastando com a via larga e populosa que deságua na ruína; advertência contra os enganadores mascarados de ovelhas dóceis que no íntimo atuam como predadores vorazes, sentenciando que a natureza de cada árvore é identificada pelos frutos práticos colhidos na realidade; nem todo aquele que repete aclamações piedosas herdará o Reino, mas unicamente quem coloca em prática a vontade do Pai celeste; e encerramento com a memorável parábola dos dois construtores: o homem prudente que assenta os alicerces da sua casa sobre a rocha maciça, resistindo incólume às tempestades, enchentes e ventos violentos, e o insensato que ergue a morada sobre a areia movediça sofrendo queda catastrófica diante das tormentas da vida; reação de profundo assombro das multidões perante a clareza e autoridade moral de Jesus, manifestamente distinta da dialética formal dos escribas da época.',
    exposition: 'Mateus 7 conclui o Sermão da Montanha com uma rigorosa triagem entre a retórica verbal e a práxis obediente. A autocrítica preventiva desterra a crueldade moralista e a Regra de Ouro sintetiza todo o cânone normativo hebraico na empatia solidária ativa; o contraste final das duas construções arquitetónicas estabelece que a verdadeira estabilidade da existência humana não depende da mera escuta intelectual dos princípios divinos, mas da sua aplicação quotidiana e corajosa como rocha inabalável.',
    life_application: 'Evite criticar e apontar defeitos nas pessoas ao seu redor sem antes examinar as suas próprias fraquezas e incoerências com sinceridade. Construa as decisões da sua vida pessoal e familiar sobre princípios firmes de verdade, honestidade e amor ao próximo, mantendo-se inabalável perante as tempestades e crises do caminho.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Mateus 1-7...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'mateus' OR 
      book = 'Mateus'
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

  runTransaction(mateusData);
  console.log(`Concluído com sucesso! ${mateusData.length} seções inseridas.`);
}

seed();
