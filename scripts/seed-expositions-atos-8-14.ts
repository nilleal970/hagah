import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Atos',
    chapter: 8,
    section_order: 1,
    section_title: 'A Expansão em Samaria e a Estrada de Gaza: O Conflito com a Simonia e a Fé do Eunuco Etíope',
    verse_range: '1-40',
    biblical_text: 'Eclosão de severa perseguição em Jerusalém com Saulo assolando lares e encarcerando crentes, dispersando a comunidade pelas regiões da Judeia e Samaria; missão pioneira do diácono Filipe descendo a uma cidade de Samaria com grande proclamação messiânica, libertações e curas prodigiosas gerando imenso júbilo urbano; adesão de Simão, mágico influente acostumado a seduzir a população com artes ocultas, que se batiza assombrado pelos sinais; envio apostólico de Pedro e João para ministrarem o Espírito Santo através da oração e imposição de mãos aos samaritanos batizados; tentativa pecaminosa de Simão oferecendo dinheiro para comprar a autoridade de conceder o Espírito, severamente repreendido por Pedro pelo coração corrompido em laço de iniquidade e instado ao arrependimento; ordem divina a Filipe para tomar o caminho desértico de Jerusalém a Gaza, abordando a carruagem de um alto dignitário eunuco da rainha Candace da Etiópia que lia o profeta Isaías sem discernimento; explicação paciente do texto do Servo Sofredor apontando Jesus, culminando no pedido espontâneo de batismo nas águas perante a confissão de fé; e o arrebatamento de Filipe conduzido pelo Espírito a Azoto, evangelizando até Cesareia.',
    exposition: 'Atos 8 registra a primeira ruptura geográfica e étnica das fronteiras de Jerusalém, onde a dispersão forçada pela violência converte-se em ímpeto missionário transcultural. A acolhida dos samaritanos e a punição à tentativa de mercantilização do dom pneumatológico (a simonia) resguardam a soberania da graça contra a corrupção patrimonialista; o batismo do eunuco estrangeiro e mutilado supera antigas exclusões legais de Deuteronômio, confirmando a universalidade irrestrita do Reino de Deus.',
    life_application: 'Não encare momentos de crise, dispersão ou transferências inesperadas na sua rotina como derrotas definitivas, mas como oportunidades de semear o bem em novos ambientes. Rejeite qualquer tentativa de instrumentalizar valores espirituais ou éticos em troca de interesses financeiros, mantendo-se acessível para instruir e apoiar quem busca a verdade com honestidade.'
  },
  {
    book: 'Atos',
    chapter: 9,
    section_order: 1,
    section_title: 'A Queda no Caminho de Damasco e os Sinais de Pedro: A Conversão de Saulo, a Cura de Eneias e a Ressurreição de Dorcas',
    verse_range: '1-43',
    biblical_text: 'Investida furiosa de Saulo respirando ameaças de morte, municiado de cartas autorizativas do Sinédrio rumo a Damasco para prender homens e mulheres do Caminho; aproximação da cidade ao meio-dia envolvida por resplendor celestial de luz fulgurante com a queda por terra e a inquirição vocal: Saulo, Saulo, por que me persegues?, identificando-Se como o Jesus ressurreto a quem perseguia; cegueira física imediata e condução pelas mãos até Damasco em três dias de jejum e recolhimento; envio relutante de Ananias instruído em visão sobre a escolha de Saulo como vaso escolhido para levar o Nome a gentios, reis e filhos de Israel; imposição de mãos restauradora caindo escamas dos olhos com enchimento do Espírito e batismo; proclamação imediata nas sinagogas afirmando a filiação divina de Jesus, assombrando os ouvintes com a inversão radical de sua trajetória; conspiração homicida judaica superada com a descida noturna de Saulo num cesto pelo muro da cidade; recepção temerosa em Jerusalém desfeita pela mediação acolhedora de Barnabé perante os apóstolos; debate e ameaças com helenistas impulsionando o retiro protetor de Saulo para Tarso em período de paz e edificação das igrejas; itinerário de Pedro descendo a Lida curando o paralítico Eneias acamado havia oito anos; e o chamado urgente a Jope diante do pranto de viúvas exibindo túnicas costuradas pela piedosa Dorcas (Tabita), culminando em sua ressurreição em oração secreta, gerando fé em muitos enquanto Pedro se hospeda na residência de Simão curtidor.',
    exposition: 'O capítulo 9 consolida a transformação existencial do mais feroz perseguidor no principal apóstolo das nações. A identificação de Cristo com a comunidade agredida ("por que me persegues?") fundamenta a eclesiologia corporativa de Paulo; a hospitalidade arrojada de Ananias e Barnabé atesta que a igreja precisa acolher e integrar antigos adversários reconciliados, enquanto os sinais operados por Pedro em Lida e Jope espelham o poder do Mestre que vivifica e restaura a esperança dos vulneráveis.',
    life_application: 'Esteja sempre aberto a reconhecer erros de trajetória e a redirecionar as suas convicções quando confrontado pela verdade e pelo bom senso. Exerça a generosidade de Barnabé dando crédito e estendendo a mão para acolher quem busca recomeçar com integridade, sem guardar preconceitos do passado.'
  },
  {
    book: 'Atos',
    chapter: 10,
    section_order: 1,
    section_title: 'O Encontro com Cornélio e a Quebra de Barreiras: O Lençol de Jope, a Imparcialidade de Deus e o Pentecostes Gentílico',
    verse_range: '1-48',
    biblical_text: 'Visão vespertina em Cesareia do centurião romano Cornélio, homem devoto e temente a Deus com toda a sua casa que praticava esmolas generosas e orava continuamente, instruído por um anjo a mandar buscar Simão Pedro em Jope; no dia seguinte ao meio-dia, êxtase orante de Pedro no terraço contemplando o céu aberto descendo um lençol imenso atado pelas quatro pontas repleto de quadrúpedes, répteis e aves considerados imundos, com a ordem de matar e comer; recusa categórica de Pedro por nunca ter ingerido alimento comum ou impuro, confrontada pela voz divina que adverte: ao que Deus purificou não chames tu comum, repetindo-se três vezes antes do recolhimento ao céu; chegada dos emissários gentios e instrução do Espírito para acompanhá-los sem hesitar; viagem a Cesareia e acolhimento na residência de Cornélio repleta de parentes e amigos íntimos; recusa da prostração do oficial reafirmando sua condição humana idêntica; declaração de Pedro compreendendo a visão ao afirmar que Deus não faz acepção de pessoas e acolhe de qualquer nação quem O teme e pratica a justiça; síntese do Evangelho proclamando a unção, morte e ressurreição de Cristo comissionado como Juiz de vivos e mortos perante as Escrituras; e a irrupção súbita do Espírito Santo caindo sobre todos os que ouviam a mensagem falando em línguas e magnificando a Deus, assombrando os circuncisos e culminando no batismo imediato nas águas.',
    exposition: 'Atos 10 constitui o divisor de águas histórico e soteriológico da expansão apostólica. A superação das leis de pureza alimentar desmantela a muralha de separação entre judeus e gentios, estabelecendo a imparcialidade divina como princípio universal inegociável; o derramamento pré-batismal do Espírito em Cesareia ratifica que a graça de Deus não está subordinada a ritos institucionais prévios, consagrando a cidadania plena dos estrangeiros na família da aliança.',
    life_application: 'Elimine de vez do seu coração qualquer resquício de discriminação, xenofobia, racismo ou preconceito social contra pessoas de diferentes culturas ou etnias. Pratique a justiça e a consideração com todos, reconhecendo que a dignidade humana independe de origens ou convenções exteriores.'
  },
  {
    book: 'Atos',
    chapter: 11,
    section_order: 1,
    section_title: 'A Apologia de Pedro e a Igreja em Antioquia: O Princípio da Inclusão, o Título de Cristãos e a Solidariedade na Crise',
    verse_range: '1-30',
    biblical_text: 'Notícia da acolhida da palavra pelos gentios gerando contenda em Jerusalém movida pelo grupo da circuncisão que censura Pedro por ter entrado na casa de incircuncisos e compartilhado refeição com eles; exposição serena e ordenada de Pedro relatando a visão do lençol em Jope, a ordem soberana do Espírito, a viagem a Cesareia com seis companheiros e o testemunho angélico narrado por Cornélio; recordação solene do momento em que o Espírito desceu sobre os gentios de modo idêntico ao início em Pentecostes, evocando a palavra do Senhor sobre o batismo no Espírito e concluindo com o repto desarmante: quem era eu para poder resistir a Deus?; apaziguamento imediato da congregação glorificando a Deus por conceder também aos gentios o arrependimento para a vida; dispersão decorrente da tribulação de Estêvão alcançando a Fenícia, Chipre e Antioquia, onde alguns cipriotas e cireneus passam a pregar diretamente aos gregos helenistas com a mão do Senhor gerando grande número de convertidos; envio fiscalizador de Barnabé por Jerusalém, que ao chegar alegra-se com a evidência visível da graça divina exortando todos à perseverança; viagem de Barnabé a Tarso para buscar Saulo, trabalhando juntos durante um ano inteiro ensinando numerosa multidão em Antioquia, onde pela primeira vez os discípulos foram denominados cristãos; e a vinda de profetas de Jerusalém com Ágabo predizendo grande fome em todo o mundo império, mobilizando a determinação voluntária de socorro financeiro conforme as posses de cada um, enviado aos presbíteros da Judeia pelas mãos de Barnabé e Saulo.',
    exposition: 'O décimo primeiro capítulo formaliza a recepção institucional dos gentios no seio da igreja-mãe através do relato transparente de Pedro. O surgimento de Antioquia como polo missionário cosmopolita e bilíngue descentraliza a liderança histórica de Jerusalém; o epíteto cristãos assinala a autonomia sociológica da nova comunidade perante o judaísmo e o paganismo, enquanto a resposta financeira à carestia une ecumenicamente as comunidades através da fraternidade solidária prática.',
    life_application: 'Esteja sempre pronto a ouvir explicações calmas e estruturadas antes de formular julgamentos apressados sobre decisões alheias. Cultive o espírito agregador de Barnabé valorizando o potencial das pessoas e participe com prontidão de ações solidárias para apoiar irmãos e comunidades em momentos de crise material.'
  },
  {
    book: 'Atos',
    chapter: 12,
    section_order: 1,
    section_title: 'A Perseguição de Herodes e a Oração Incessante: O Martírio de Tiago, a Libertação de Pedro e a Queda do Tirano',
    verse_range: '1-25',
    biblical_text: 'Investida violenta do rei Herodes Agripa I contra a igreja assassinando pela espada Tiago irmão de João; prisão subsequente de Simão Pedro durante os dias dos pães ázimos com forte custódia de quatro escoltas de quatro soldados cada, planejando exibi-lo ao povo após a Páscoa; mobilização unânime da igreja que realizava contínua e fervorosa oração a Deus em seu favor; na véspera do julgamento, sono sereno de Pedro atado com duas correntes entre dois soldados e sentinelas guardando o portão, despertado pelo toque de um anjo com resplendor na cela ordenando que se levantasse, caindo as correntes de suas mãos; colocação de cinto, sandálias e capa seguindo o anjo pensando tratar-se de visão; transposição da primeira e segunda sentinelas e abertura automática do grande portão de ferro que dava para a cidade; desaparecimento do anjo na primeira rua e tomada de consciência de Pedro sobre o resgate da tirania de Herodes; ida à residência de Maria mãe de João Marcos onde muitos estavam congregados orando; sobressalto da criada Rode que ao reconhecer a voz de Pedro deixa o portão fechado por alegria correndo a anunciar, desacreditada pelos presentes que a julgam louca ou sugerem ser o seu anjo; batidas insistentes até abrirem e ficarem atônitos, acalmados pelo gesto de silêncio de Pedro que relata o livramento, pede para avisar Tiago e os irmãos e retira-se para outro local; comoção furiosa entre os soldados e execução das sentinelas por ordem real; deslocamento de Herodes para Cesareia recebendo embaixada de Tiro e Sídon com discurso pomposo em vestes reais aclamado pela turba bajuladora como voz de deus e não de homem; golpe fulminante imediato do anjo do Senhor por não conferir a glória a Deus, consumido por vermes até expirar; crescimento vigoroso da palavra divina; e o retorno de Barnabé e Saulo de Jerusalém a Antioquia com João Marcos.',
    exposition: 'Atos 12 estabelece o confronto dramático entre a arrogância opressora do poder imperial dinástico de Herodes e a eficácia silenciosa da oração intercessora da igreja desarmada. A libertação de Pedro reafirma a proteção providencial da missão até que o testemunho se complete, enquanto a decomposição física do déspota bajulado como divindade sentencia a efemeridade dos regimes totalitários diante da soberania incontestável do Criador e da perenidade da Palavra.',
    life_application: 'Não perca a paz interior nem o sono sereno mesmo quando cercado por pressões institucionais ou circunstâncias que pareçam insolúveis. Confie no valor da oração perseverante em grupo e guarde-se contra a soberba e a busca de adulação pessoal, atribuindo sempre o mérito das suas vitórias à graça divina.'
  },
  {
    book: 'Atos',
    chapter: 13,
    section_order: 1,
    section_title: 'A Primeira Viagem Missionária e o Sermão em Pisídia: O Confronto em Pafos e a Justificação pela Fé',
    verse_range: '1-52',
    biblical_text: 'Colegiado profético e docente na igreja de Antioquia com Barnabé, Simeão Níger, Lúcio de Cirene, Manaém companheiro de infância de Herodes e Saulo; ordem solene do Espírito Santo durante culto e jejum separando Barnabé e Saulo para a obra vocacionada, consagrados com oração e imposição de mãos; descida a Selêucia e navegação até Chipre anunciando a palavra nas sinagogas de Salamina acompanhados de João Marcos; travessia de toda a ilha até Pafos encontrando o mago e falso profeta judeu Barjesus (Elimas), associado ao procôncio Sérgio Paulo varão prudente que desejava ouvir a verdade; oposição do encantador tentando desviar o magistrado, repreendido por Saulo (doravante denominado Paulo) cheio do Espírito como filho do diabo e inimigo da justiça, sentenciado com cegueira temporária que convence o governador pela doutrina; partida de Pafos para Perge da Panfília de onde João Marcos regressa a Jerusalém; chegada a Antioquia da Pisídia e convite na sinagoga aos sábados para palavra de exortação; longo sermão de Paulo recapitulando a história de Israel desde a libertação do Egito, os juízes e Davi como antecessor do Salvador prometido; proclamação de que as autoridades de Jerusalém condenaram Jesus cumprindo sem saber as profecias, ressuscitado por Deus e contemplado por testemunhas; anúncio da justificação plena de todo o pecado pela fé em Cristo, inatingível pelo sistema da Lei de Moisés; entusiasmo dos gentios solicitando a repetição da mensagem no sábado seguinte quando a cidade inteira acorre; ciúmes e blasfêmias de líderes opositores respondidos com a resolução categórica de se voltarem aos gentios conforme o mandato de Isaías como luz das nações; júbilo dos gentios crendo na vida eterna e difusão regional da mensagem; e perseguição incitada expulsando os apóstolos dos termos da cidade, que sacodem o pó dos pés e seguem jubilosos cheios do Espírito para Icônio.',
    exposition: 'O décimo terceiro capítulo inaugura o movimento de expansão missionária transcultural autônoma e registra a transição da liderança apostólica para Paulo. O embate com o falso profeta perante a autoridade romana simboliza a vitória da verdade cristã sobre o sincretismo mágico pagão; o discurso em Antioquia da Pisídia formula o núcleo soteriológico paulino da justificação pela fé emancipada dos limites rituais da Torá, consolidando a missão gentílica como desígnio profético originário.',
    life_application: 'Esteja atento às orientações da consciência e às convocações éticas para novos desafios, mesmo que eles exijam sair da sua zona de conforto. Enfrente oposições e críticas com serenidade e argumentos sólidos, sabendo redirecionar os seus esforços para onde houver acolhimento genuíno e disposição de crescer na verdade.'
  },
  {
    book: 'Atos',
    chapter: 14,
    section_order: 1,
    section_title: 'O Ministério Itinerante e o Retorno a Antioquia: O Tumulto em Listra, a Confirmação das Igrejas e a Porta dos Gentios',
    verse_range: '1-28',
    biblical_text: 'Atuação conjunta de Paulo e Barnabé na sinagoga de Icônio com grande fé de judeus e gregos, permanecendo longo tempo com intrepidez sob milagres confirmatórios do Senhor ante a divisão da cidade; conspiração armada para apedrejá-los ensejando fuga prudente para as cidades da Licaônia, Listra e Derbe; cura em Listra de um homem coxo de nascença que jamais havia andado após Paulo fitar nele os olhos discernindo fé salvadora, saltando em pé; comoção pagã ensandecida aclamando Barnabé como Zeus e Paulo como Hermes em língua licaônica, trazendo touros e grinaldas com sacerdotes idólatras às portas para oferecer sacrifícios; rasgar de vestes e correria angustiada dos apóstolos para o meio da turba desfazendo o delírio, proclamando o Evangelho criacional que convida ao Deus vivo provedor de chuvas, estações férteis e alegria ao coração humano, mal conseguindo deter a oferenda; chegada de opositores vindos de Antioquia e Icônio instigando a multidão que apedreja Paulo e o arrasta para fora da cidade supondo-o morto; reconstituição física cercado pelos discípulos e reingresso na cidade partindo no dia seguinte com Barnabé para Derbe; evangelização frutuosa em Derbe e corajoso itinerário de regresso passando novamente por Listra, Icônio e Antioquia da Pisídia, fortalecendo a alma dos discípulos e admoestando-os sobre a necessidade de passar por muitas tribulações para entrar no Reino de Deus; instituição de presbíteros em cada igreja com oração e jejum encomendando-os ao Senhor; passagem pela Pisídia, Panfília, Perge e Atália; e navegação de retorno à igreja enviadora de Antioquia da Síria reunindo a congregação para relatar todas as grandezas operadas por Deus e como havia aberto aos gentios a porta da fé, permanecendo com eles longo tempo.',
    exposition: 'Atos 14 encerra o primeiro ciclo missionário de Paulo desmascarando a ilusão da apoteose idolátrica e a volatilidade da opinião pública, que transita rapidamente da adoração ingênua ao linchamento assassino. O sermão de Listra estabelece o modelo de teologia natural apologética aos pagãos centrada na providência benevolente do Criador; o itinerário de retorno evidencia a seriedade pastoral na consolidação eclesiológica mediante a ordenação presbiteral local e a consciência madura do custo do discipulado histórico.',
    life_application: 'Não se iluda com elogios excessivos ou homenagens efêmeras das pessoas, sabendo como o humor social e os aplausos mundanos mudam com rapidez. Persevere no cumprimento do seu dever mesmo diante de contratempos e dores físicas ou morais, investindo no fortalecimento dos outros e prestando contas transparentes dos seus trabalhos.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'atos' OR book = 'Atos') AND chapter = ?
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
    console.log(`✓ Atos ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 8 a 14 de Atos...');
seed();
console.log('Segundo lote de Atos concluído com êxito!');
