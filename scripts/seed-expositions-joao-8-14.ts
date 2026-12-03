import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'João',
    chapter: 8,
    section_order: 1,
    section_title: 'A Luz do Mundo e a Liberdade da Verdade: O Perdão Compassivo e a Preexistência do Eu Sou',
    verse_range: '1-59',
    biblical_text: 'Interrupção do ensino matinal no templo por escribas e fariseus trazendo uma mulher surpreendida em adultério para forçar armadilha legal, desarmada pelo silêncio sereno de Jesus escrevendo na terra e pelo repto moral de que o sem pecado atirasse a primeira pedra, desfazendo o tribunal punitivo até restar unicamente a acusada, despedida com o perdão restaurador e a exortação a não pecar mais; autodeclaração de Jesus como a Luz do Mundo que dissipa trevas existenciais e orienta os passos da vida; debate sobre o testemunho próprio validado em comunhão recíproca com o Pai celestial; advertência sobre o destino de morrer em culpas sem acolher a Sua missão; elucidação sobre a verdadeira emancipação humana assegurando que o conhecimento vivo da verdade libertará os discípulos da escravidão moral do erro; desmistificação da linhagem puramente genética de Abraão em prol da paternidade manifesta nas obras éticas; e confronto terminal culminando na afirmação categórica de Sua preexistência ontológica: "Antes que Abraão existisse, Eu Sou", escapando à fúria de apedrejamento ao retirar-Se do recinto sagrado.',
    exposition: 'João 8 polariza a dialética entre a luz redentora e as trevas da autojustificação inquisitorial. O episódio da mulher apanhada em transgressão desmascara o moralismo hipócrita que manipula a Lei como instrumento de poder e desumanização; o discurso sobre a liberdade estabelece que a redenção autêntica não é autonomia política externa, mas libertação interior do cativeiro do egoísmo, selada pela afirmação de divindade eterna que transcende a temporalidade patriarcal.',
    life_application: 'Não se apresse a apontar o dedo ou atirar pedras de condenação contra os erros alheios, lembrando-se com humildade das suas próprias falhas e fragilidades. Busque a liberdade que nasce da honestidade e da convivência diária com a verdade, recusando o aprisionamento moral de condutas corruptas.'
  },
  {
    book: 'João',
    chapter: 9,
    section_order: 1,
    section_title: 'O Cego de Siloé e o Discernimento Espiritual: A Luz que Restaura e a Cegueira dos Doutores',
    verse_range: '1-41',
    biblical_text: 'Encontro no caminho com um homem cego de nascença motivando a pergunta dos discípulos sobre quem teria pecado para nascer assim, refutada categoricamente por Jesus ao afirmar que a circunstância se destinava à manifestação das obras gloriosas de Deus enquanto é dia; aplicação de lodo aos olhos e a ordem imperativa para lavar-se no poço de Siloé (que significa Enviado), retornando com visão perfeita; controvérsia entre vizinhos diante da identidade do mendigo restaurado; inquérito minucioso movido por líderes fariseus acusando Jesus de violar a santidade do sábado por ter produzido lodo; interrogatório aos pais do homem que respondem com receio por temerem excomunhão da sinagoga; segunda acareação do homem restaurado mantendo firmeza inabalável perante intimidações, declarando com clareza factual que era cego e agora vê; expulsão do templo pelos magistrados indignados com sua firmeza doutrinária; encontro consolador de Jesus com o homem excluído revelando-Se plenamente como o Filho do Homem, provocando sua adoração prostrada; e o veredito judicial declarando que veio ao mundo para que os desprovidos de vista enxerguem e os presunçosos que alegam enxergar permaneçam na cegueira de sua culpa moral.',
    exposition: 'O sexto sinal joanino desconstrói teologias arcaicas que vinculam enfermidade a retribuição penal por culpas individuais ou ancestrais. O itinerário do cego curado espelha o amadurecimento progressivo da fé (de homem chamado Jesus a profeta, até a adoração ao Filho do Homem), ao passo que a resistência inquisitorial dos letrados expõe a ironia da cegueira hermenêutica daqueles cuja soberba institucional os impede de contemplar a luz cristalina dos fatos.',
    life_application: 'Não permita que dogmas rígidos ou pressões corporativas o façam negar evidências claras do bem ou calar o testemunho da verdade em sua vida. Tenha coragem para sustentar suas convicções com integridade, mesmo diante do isolamento social ou da incompreensão de autoridades do seu meio.'
  },
  {
    book: 'João',
    chapter: 10,
    section_order: 1,
    section_title: 'O Bom Pastor e a Festa da Dedicação: A Porta das Ovelhas e a Unidade Suprema com o Pai',
    verse_range: '1-42',
    biblical_text: 'Apresentação metafórica do aprisco comunitário diferenciando o pastor legítimo que entra pela porta e chama as suas ovelhas por seus próprios nomes do ladrão que escala o muro para pilhar; revelação de Si mesmo como a Porta das Ovelhas pela qual o ser humano encontra segurança, pastagens fartas e vida em abundância; consagração da identidade como o Bom Pastor que doa sacrificialmente a Sua própria vida pelas ovelhas, contrastado vivamente com o mercenário assalariado que foge covarde perante a aproximação dos lobos por não ter zelo autêntico pelo rebanho; menção profética a outras ovelhas dispersas que serão congregadas para compor um único rebanho sob um só pastor; autoridade soberana de entregar a Sua vida voluntariamente e o poder incontestável de a reaver por determinação do Pai; nova interpelação hostil no pórtico de Salomão durante o inverno na Festa da Dedicação cobrando respostas taxativas; reafirmação de que as Suas obras testificam de Sua missão perante quem recusa crer por não ser do Seu rebanho, proclamando que as Suas ovelhas ouvem a Sua voz, recebem a vida eterna e ninguém as arrebatará de Suas mãos amorosas; afirmação de unidade absoluta: "Eu e o Pai somos um"; recusa de apedrejamento por suposta blasfêmia fundamentada na própria Escritura; e retirada para além do Jordão onde inúmeros acolhem Sua palavra recordando o testemunho íntegro de João.',
    exposition: 'João 10 reconstrói a metáfora pastoral veterotestamentária desmascarando a tirania de lideranças mercenárias que exploram o povo da aliança para benefício corporativo. Ao afirmar que o Bom Pastor não hesita em sacrificar a Sua integridade vital em defesa das ovelhas vulneráveis, Jesus estabelece o padrão inegociável da autoridade messiânica fundamentada no cuidado afetivo, universal e ontologicamente unido ao coração de Deus.',
    life_application: 'Exerça papéis de responsabilidade e liderança na família, na comunidade e no ambiente profissional com zelo genuíno e espírito protetor, sem agir por conveniência mesquinha. Saiba reconhecer e ouvir a voz dos bons princípios no seu íntimo, encontrando segurança e serenidade nas mãos da providência.'
  },
  {
    book: 'João',
    chapter: 11,
    section_order: 1,
    section_title: 'A Ressurreição de Lázaro e o Complô do Sinédrio: A Vitória sobre o Túmulo e a Profecia de Caifás',
    verse_range: '1-57',
    biblical_text: 'Comunicação sobre a enfermidade grave de Lázaro em Betânia enviada por suas irmãs Marta e Maria, recebida com a deliberação de permanecer dois dias adicionais além do Jordão para a revelação da glória do Pai; decisão de retornar à Judeia superando os receios dos discípulos ante o perigo iminente de apedrejamento; chegada a Betânia constatando que Lázaro jazia sepultado havia quatro dias inteiros; encontro comovente com Marta que expressa fé inabalável em Sua intercessão, respondido com a proclamação solene: "Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá", acolhida pela confissão messiânica da discípula; chegada comovida de Maria chorando a Seus pés acompanhada de pranteadores; profunda perturbação e o pranto empático de Jesus comovendo a multidão perante a tumba; ordem para remover a pesada pedra da entrada superando os escrúpulos de odor putrefato manifestados por Marta; oração pública de gratidão ao Pai e o brado imperativo em alta voz convocando Lázaro para fora; saída do defunto com mãos, pés e rosto atados em faixas e lençóis, seguido da ordem para desatá-lo e deixá-lo caminhar; fé de muitos judeus testemunhas oculares; convocação urgente do Sinédrio temendo a intervenção militar de Roma ante o prestígio crescente do Nazareno; e a profecia solene proferida involuntariamente pelo sumo sacerdote Caifás sentenciando a conveniência de um homem morrer pelo povo para não perecer a nação inteira, articulando o plano de assassinato que impulsiona o retiro discreto de Jesus para Efraim.',
    exposition: 'O sétimo e culminante sinal do quarto Evangelho estabelece a soberania absoluta do Cristo sobre a morte física no momento em que a decomposição orgânica já era incontestável pela cronologia fúnebre judaica. A ressurreição de Lázaro torna-se o estopim histórico e judicial da Paixão, confirmando na profecia irônica de Caifás a verdade teológica de que a morte do Justo congrega os filhos de Deus dispersos pela força da aliança redentora.',
    life_application: 'Mantenha a esperança e a firmeza ética mesmo quando situações na vida parecerem irremediavelmente perdidas ou sepultadas pelo desânimo. Exerça a solidariedade e o afeto sincero perante o luto e as dores do próximo, sabendo que a vida e o bem sempre têm a última palavra sobre as derrotas do presente.'
  },
  {
    book: 'João',
    chapter: 12,
    section_order: 1,
    section_title: 'A Unção em Betânia e a Entrada Triunfal: O Perfume Derramado, o Grão de Trigo e a Hora da Glorificação',
    verse_range: '1-50',
    biblical_text: 'Banquete íntimo em Betânia na residência de Lázaro ressurreto seis dias antes da Páscoa judaica com Marta no serviço diligente à mesa; Maria quebra um frasco de alabastro derramando meio litro de bálsamo precioso de nardo puro sobre os pés de Jesus, secando-os com os próprios cabelos e perfumando a residência inteira; repreensão avarenta e hipócrita de Judas Iscariotes alegando conveniência de venda para socorro aos pobres, desmascarada pela sua prática reiterada de furto da bolsa comum dos discípulos; defesa enfática de Jesus acolhendo a unção como antecipação solene e profética do Seu sepultamento; curiosidade da população atraída pela visão conjunta de Jesus e Lázaro motivando plano de assassinato sacerdotal contra este último; entrada triunfal em Jerusalém montado num jumentinho sob aclamações populares cortando ramos de palmeiras e entoando Hosanas ao Rei de Israel; perplexidade dos fariseus que constatam o mundo inteiro correr após Ele; aproximação de peregrinos gregos solicitando a Filipe verem a Jesus, ensejando a proclamação da chegada da Hora messiânica através da alegoria do grão de trigo que caindo na terra precisa morrer para produzir fruto abundante; apelo ao desapego radical da própria vida terrena para resguardá-la na eternidade; oração filial pedindo a glorificação do Nome divino respondida com voz tonitruante dos céus interpretada como anjo pela turba; declaração de que quando for alçado da terra atrairá todos a Si mesmo, predizendo a crucifixão; e a advertência final contra o fechamento voluntário de corações que amam mais a glória efêmera humana do que a aprovação do Criador.',
    exposition: 'João 12 faz a transição entre o Livro dos Sinais e o Livro da Glória. O contraste entre a extravagância generosa do amor de Maria e a mesquinhez interesseira de Judas denuncia a avareza clerical que instrumentaliza os necessitados para lucro ilícito; o anúncio da vinda dos gregos sinaliza a universalização da redenção através do caminho do grão de trigo, onde o julgamento do mundo e a queda do príncipe das trevas se consumam não pela força militar, mas pela elevação sacrificial na cruz.',
    life_application: 'Não hesite em expressar apreço, gratidão e dedicação desinteressada àqueles que você ama e aos ideais éticos em que acredita, sem calcular mesquinharias. Compreenda que grandes realizações e legados benéficos na sociedade quase sempre exigem renúncias diárias e a coragem de semear o próprio esforço em benefício do bem comum.'
  },
  {
    book: 'João',
    chapter: 13,
    section_order: 1,
    section_title: 'O Lava-Pés e o Mandamento Novo: A Toalha da Humildade, a Saída Noturna do Traidor e o Aviso a Pedro',
    verse_range: '1-38',
    biblical_text: 'Abertura com a solenidade da hora do regresso messiânico ao Pai amando os Seus até ao extremo antes da refeição pascal; levantamento da mesa durante a ceia despindo o manto exterior, cingindo-Se de uma toalha e deitando água numa bacia para lavar pacientemente os pés dos apóstolos secando-os com a toalha; recusa impulsiva e chocada de Simão Pedro superada pelo alerta de que sem essa participação não teria parte com Ele, estendendo o desejo aos pés, mãos e cabeça; lição sublime de liderança servidora estabelecendo que se o Senhor e Mestre lavou os seus pés, devem igualmente lavar os pés uns dos outros em ato exemplar de despojamento; advertência sobre a bem-aventurança que reside em praticar o que se compreende; profunda angústia de espírito à mesa revelando que um dos comensais haveria de O trair; discrição do discípulo amado reclinado sobre o peito de Jesus indagando sob a orientação de Pedro sobre o traidor, identificado na entrega do bocado de pão a Judas Iscariotes que sai apressado em direção à escuridão da noite; proclamação de glorificação do Filho do Homem e promulgação do Mandamento Novo ordenando que se amem mutuamente da mesma forma como Ele os amou, como marca identitária irrefutável perante a humanidade; e a interpelação arrojada de Pedro prometendo dar a vida por Ele, refutada pelo aviso categórico de que antes do canto do galo ele O negaria três vezes seguidas.',
    exposition: 'O capítulo 13 inaugura os discursos de despedida do quarto Evangelho através de uma parábola em ação: o Deus encarnado de joelhos diante dos pés imundos de Seus seguidores. O lava-pés estabelece o serviço humilde como a verdadeira hierarquia do Reino e o único canal de participação com o Cristo; a despedida de Judas e a chegada da noite sublinham o embate cósmico entre as trevas da deslealdade e o brilho do Mandamento Novo, cuja prática do amor despojado constitui a apologética insuperável da igreja no mundo.',
    life_application: 'Exerça posições de comando, autoridade ou responsabilidade despojando-se de qualquer postura de arrogância ou distanciamento perante as pessoas ao seu redor. Pratique o serviço generoso em gestos simples do cotidiano e cultive um amor ativo e perdoador em seus relacionamentos, reconhecendo que a verdadeira nobreza está na capacidade de servir com modéstia.'
  },
  {
    book: 'João',
    chapter: 14,
    section_order: 1,
    section_title: 'O Caminho, a Verdade e a Vida: O Conforto do Coração, a Morada Paternal e o Dom do Parácleto',
    verse_range: '1-31',
    biblical_text: 'Consolação pastoral imperativa para não perturbar o coração perante incertezas mantendo a confiança serena em Deus e em Cristo; garantia das muitas moradas preparadas na casa do Pai e a promessa inegociável de regresso para acolher os Seus em comunhão perpétua; inquietação de Tomé alegando desconhecimento do roteiro respondida com a declaração basilar: "Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim"; réplica pastoral ao pedido ingênuo de Filipe para contemplar o Pai asseverando que quem vê o Filho vê o próprio Pai por residirem em união íntima e recíproca; promessa de que quem crê realizará obras semelhantes e até maiores em decorrência de Sua exaltação celeste; garantia da eficácia da oração em Seu nome voltada para a glória do Pai; promessa do envio de outro Consolador permanente, o Espírito da Verdade a quem o mundo não pode receber por não O ver nem conhecer, mas que habita intimamente e permanece nos discípulos; garantia de que não ficariam desamparados como órfãos na história; vínculo indissolúvel entre o amor e a obediência aos Seus mandamentos garantindo a morada conjunta do Pai e do Filho no indivíduo fiel; anúncio de que o Espírito Santo ensinará todas as coisas e fará recordar tudo quanto ensinou; entrega do legado inestimável da Sua paz que supera todo o fingimento e insuficiência do mundo; e a partida resoluta do Cenáculo para enfrentar o conflito final contra o dominador deste mundo que sobre Ele não tem poder algum.',
    exposition: 'João 14 desdobra a teologia trinitária e o consolo pneumatológico perante a partida física do Redentor. Ao definir-Se como o caminho exclusivo para o Pai, Jesus não exclui pela imposição arrogante, mas abre a mediação relacional encarnada da verdade e da vida eterna; o anúncio do Parácleto assegura que a comunidade da fé jamais enfrentará a orfandade histórica, dispondo da presença viva do Espírito que atualiza a revelação e concede a estabilidade da paz interior em meio a todas as tribulações do mundo.',
    life_application: 'Não permita que as incertezas do futuro ou as crises da sociedade desestabilizem a serenidade e a confiança que devem nortear o seu coração. Mantenha os seus princípios alinhados com o bem e desfrute da paz interior que nasce do dever cumprido e da presença consoladora da verdade na sua rotina diária.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'joao' OR book = 'João') AND chapter = ?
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
    console.log(`✓ João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 8 a 14 de João...');
seed();
console.log('Segundo lote de João concluído com êxito!');
