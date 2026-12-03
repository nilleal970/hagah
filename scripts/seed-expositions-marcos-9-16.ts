import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Marcos',
    chapter: 9,
    section_order: 1,
    section_title: 'A Transfiguração e a Descida ao Sofrimento: A Fé que Supera o Impossível e a Pedagogia da Humildade',
    verse_range: '1-50',
    biblical_text: 'Subida ao monte alto com Pedro, Tiago e João onde Jesus Se transfigura com vestes alvas resplandecentes ao lado de Moisés e Elias, interrompido pela proposta confusa de erguer três tendas e coberto por nuvem luminosa com a voz paternal ordenando ouvi-l\'O; descida do monte com instrução de reserva e esclarecimento sobre Elias ter vindo em João Batista; encontro com os discípulos em apuros perante a multidão e escribas incapazes de acudir um jovem com crises graves de possessão muda e destrutiva; diálogo com o pai angustiado que clama pelo socorro à sua fé vacilante, seguido pela cura imediata e instrução aos seguidores sobre a necessidade da oração perseverante; passagem discreta pela Galileia com o segundo anúncio da entrega e morte; debate no caminho sobre quem seria o maior, respondido com a colocação de uma criança ao colo como padrão de serviço; e o ensinamento sobre a tolerância com quem opera o bem em Seu nome, alertando contra escândalos e exortando a manter o sal da paz interior.',
    exposition: 'Marcos 9 articula o vislumbre glorioso da soberania messiânica com o choque imediato da fragilidade humana na planície. A incapacidade inicial dos discípulos diante da enfermidade diagnostica a dependência presunçosa de forças próprias, redirecionando o discipulado para a oração contrita; a definição do maior como o servo de todos e o acolhimento do pequenino desmantelam o apetite humano por hierarquias de prestígio.',
    life_application: 'Não se apegue a momentos excepcionais de triunfo ou conforto espiritual de modo a esquecer os deveres de socorro no quotidiano. Cultive a modéstia em todas as relações, assumindo a postura prática de servir em vez de disputar destaque ou reconhecimento.'
  },
  {
    book: 'Marcos',
    chapter: 10,
    section_order: 1,
    section_title: 'A Aliança Matrimonial e a Ilusão das Posses: O Servo que Dá a Vida e o Clamor de Bartimeu',
    verse_range: '1-52',
    biblical_text: 'Instrução nos confins da Judeia além do Jordão confrontando a casuística do divórcio sob o desígnio originário da criação onde o casal forma uma só carne inseparável, advertindo contra a dureza dos corações; acolhimento caloroso e bênção sobre as crianças trazidas apesar do protesto dos discípulos, declarando que o Reino pertence aos que o recebem com simplicidade infantil; interpelação de um homem influente e abastado sobre a posse da vida eterna, amado por Jesus mas confrontado com a exigência de vender seus bens e partilhar com os pobres para segui-l\'O, retirando-se pesaroso por suas riquezas; reflexão solene sobre a quase impossibilidade de os ricos entrarem no Reino, superada pela graça omnipotente de Deus; terceiro anúncio explícito da condenação, escárnio e ressurreição em Jerusalém; pretensão de Tiago e João por tronos de honra desarmada pelo imperativo de que quem quiser ser o primeiro seja escravo de todos, espelhado no Filho do Homem que veio para servir e dar a vida em resgate de muitos; e a cura comovente do cego mendigo Bartimeu em Jericó, que salta da capa e O segue estrada fora ao recobrar a visão.',
    exposition: 'O capítulo 10 confronta os pilares de segurança do mundo antigo: o controle patriarcal das uniões civis, a acumulação de patrimônio como sinal de virtude e a aspiração pelo domínio político. Ao elevar os vulneráveis e contrastar a recusa do aristocrata rico com a fé despojada do mendigo cego de Jericó, Marcos estabelece o paradoxo fundamental do discipulado: a perda voluntária do poder é a única porta para a verdadeira visão espiritual.',
    life_application: 'Avalie com coragem se os seus bens, ambições materiais ou busca por garantias terrenas não estão a impedir o seu crescimento ético e espiritual. Pratique a liderança através do auxílio generoso e esteja pronto para abandonar capas de comodismo para seguir a verdade com determinação.'
  },
  {
    book: 'Marcos',
    chapter: 11,
    section_order: 1,
    section_title: 'A Entrada Messiânica e o Templo Purificado: A Figueira Estéril e o Confronto da Autoridade',
    verse_range: '1-33',
    biblical_text: 'Aproximação de Jerusalém por Betfagé e Betânia com o envio de discípulos para recolherem um jumentinho desatado sobre o qual ninguém havia montado; entrada triunfal aclamada com mantos, ramos cortados dos campos e cânticos de Hosana ao Reino vindouro de Davi; inspeção ao templo ao entardecer e retiro para Betânia; na manhã seguinte, fome no caminho e maldição profética contra uma figueira frondosa que ostentava apenas folhagem sem fruto algum; entrada no recinto sagrado de Jerusalém derrubando mesas de cambistas e assentos de vendedores de pombas, estancando o tráfego de utensílios e reivindicando a Casa de Deus como espaço universal de oração perante o conluio dos líderes para O eliminar; constatação no dia seguinte da figueira ressequida até às raízes, aproveitada para ensinar sobre a convicção na oração e o dever inegociável do perdão interpessoal; e nova interpelação no templo por sumos sacerdotes, escribas e anciãos sobre a fonte da Sua autoridade, neutralizada com o dilema ético irrespondível acerca da origem celestial ou humana do batismo de João.',
    exposition: 'Marcos 11 utiliza a técnica literária do intercalamento (a figueira estéril emoldurando a intervenção no santuário) para profetizar o julgamento sobre o culto exterior desconectado da justiça. A montaria humilde desmistifica o triunfalismo imperial, enquanto a purificação do templo condena a mercantilização predatória da fé, afirmando que uma religiosidade sem frutos de arrependimento e acolhimento universal está sentenciada ao esvaziamento moral.',
    life_application: 'Não se apoie em aparências formais de piedade ou em rotinas exteriores que não produzam frutos práticos de integridade, oração sincera e perdão mútuo. Exerça retidão nos seus compromissos, limpando o seu comportamento de interesses meramente utilitários ou comerciais.'
  },
  {
    book: 'Marcos',
    chapter: 12,
    section_order: 1,
    section_title: 'As Controvérsias Dialéticas e a Viúva Pobre: Os Lavradores Infiéis, a César e o Amor Integral',
    verse_range: '1-44',
    biblical_text: 'Apresentação da parábola da vinha arrendada a lavradores violentos que espancam mensageiros sucessivos e assassinam o filho herdeiro na esperança de usurparem a posse, concluindo com a citação profética da pedra rejeitada pelos construtores tornada angular; armadilha capciosa de fariseus e herodianos sobre a obrigatoriedade do tributo imperial romano, desarmada com a exibição do denário e o princípio de restituir a César o que é de César e a Deus o que pertence a Deus; refutação à especulação fictícia dos saduceus sobre a ressurreição mediante a prova da fidelidade do Deus dos patriarcas vivos; síntese magistral solicitada por um escriba sincero, consagrando o Shemá no amor absoluto a Deus com todo o coração, entendimento e forças, e o amor ao próximo como a si mesmo, reconhecendo que tais mandamentos superam sacrifícios rituais; questionamento bíblico sobre o Messias como Senhor e não mero filho de Davi; advertência contra a pompa exibicionista dos escribas que devoram casas de viúvas sob pretextos religiosos; e a observação atenta junto ao gazofilácio onde a doação ínfima de duas pequenas moedas por uma viúva desvalida é proclamada como a maior de todas, por entregar todo o seu sustento vital.',
    exposition: 'O capítulo 12 expõe o confronto dialético terminal no centro nervoso do poder em Jerusalém, desmascarando a aliança entre hipocrisia política e conveniência teológica. O resumo da Lei unifica a adoração interior à compaixão solidária, enquanto o contraste cortante entre a predação patrimonial exercida pelos escribas e a entrega sacrificial da viúva indigente estabelece a medida absoluta do discipulado: a generosidade total e invisível aos olhos do mundo.',
    life_application: 'Não avalie a generosidade ou a grandeza pessoal por volumes ostentosos ou critérios de visibilidade externa, mas pela inteireza de coração com que você se doa ao bem. Ame a Deus através do respeito concreto aos semelhantes e mantenha-se vigilante contra o exibicionismo moral em todos os ambientes.'
  },
  {
    book: 'Marcos',
    chapter: 13,
    section_order: 1,
    section_title: 'O Sermão Profético no Monte das Oliveiras: O Princípio das Dores, o Ensaio Histórico e o Chamado à Vigilância',
    verse_range: '1-37',
    biblical_text: 'Admiração dos discípulos diante da grandiosidade arquitetónica das pedras do santuário refutada pela predição categórica de que não restará pedra sobre pedra que não seja derrubada; recolhimento no Monte das Oliveiras defronte do templo com Pedro, Tiago, João e André indagando em segredo sobre o tempo dos acontecimentos e os sinais confirmatórios; advertência imperativa contra embustes de pretensos redentores, rumores de guerras bélicas, abalos sísmicos e carências alimentares como início dos labores de parto; previsão de perseguições ante tribunais e açoites com a promessa da condução verbal pelo Espírito Santo enquanto a mensagem é proclamada às nações; alerta sobre cisões familiares, abominação desoladora e fuga urgente aos montes da Judeia; dias de angústia abreviados pelos eleitos e a manifestação visível do Filho do Homem nas nuvens com soberania e anjos coligindo os Seus; lição da figueira cujos ramos tenros anunciam a proximidade da estação; solenidade da palavra imutável perante o céu e a terra; e o mistério do momento exato reservado unicamente ao Pai, rematado pela parábola do senhor que viaja deixando responsabilidades aos servos e recomendando ao porteiro a vigilância contínua.',
    exposition: 'Marcos 13 combina a profecia iminente da destruição do templo histórico em 70 d.C. com os contornos escatológicos da consumação da história universal. O foco dominante do discurso não se volta para a especulação cronológica estéril, mas para a sobriedade ética, a perseverança destemida perante hostilidades públicas e o imperativo de viver em constante estado de prontidão e discernimento espiritual.',
    life_application: 'Mantenha-se lúcido e equilibrado perante cenários de incerteza, crises sociais ou previsões alarmistas que espalham ansiedade e medo desordenado. Cumpra com dedicação, integridade e fidelidade as suas responsabilidades quotidianas, vivendo com a consciência limpa e vigilante.'
  },
  {
    book: 'Marcos',
    chapter: 14,
    section_order: 1,
    section_title: 'A Conspiração, a Ceia e o Horto da Agonia: O Vaso de Alabastro, a Traição e as Lágrimas da Fraqueza',
    verse_range: '1-72',
    biblical_text: 'Articulação dissimulada de sumos sacerdotes e escribas para capturar Jesus com astúcia antes da festa pascal; banquete em Betânia na casa de Simão o leproso onde uma mulher parte um vaso precioso de alabastro derramando nardo puro sobre a Sua cabeça, defendida perante murmurações mesquinhas com o elogio memorial de que antecipava o Seu corpo para a sepultura; iniciativa de Judas Iscariotes pactuando a entrega por ganho pecuniário; preparativos da ceia pascal no cenáculo mobiliado e anúncio angustiante da deslealdade de um dos presentes à mesa; bênção e partilha do pão como Seu corpo e do cálice como sangue da aliança derramado por muitos, apontando para o banquete no Reino consumado; predição do tropeço geral no trajeto até ao Monte das Oliveiras e refutação impulsiva de Pedro; profunda aflição e pavor no Getsêmani com a súplica em terra para afastar o cálice, curvando-Se à vontade irrevogável do Pai enquanto os apóstolos adormecem sucessivamente; chegada de Judas com turba armada com espadas e o sinal identificador do beijo traiçoeiro; recusa de atos de violência armada e dispersão apressada dos discípulos; audiência no palácio do sumo sacerdote sob testemunhos contraditórios, confirmando sob juramento solene a Sua majestade gloriosa à direita do Poder divino perante a acusação de blasfémia e escárnios físicos; e o colapso moral de Pedro no pátio inferior negando três vezes conhecer o Nazareno ao ser interpelado por servas, desabando em pranto convulsivo ao despertar com o segundo canto do galo.',
    exposition: 'O capítulo 14 reúne os contrastes mais intensos da narrativa do Servo Sofredor. A adoração extravagante e profética da mulher anônima em Betânia acusa a mesquinhez interesseira dos discípulos e a traição de Judas; a ceia ressignifica a libertação do Egito como sacrifício redentor perpétuo, ao passo que a agonia no Getsêmani estabelece a vitória da oração submissa sobre as fragilidades da carne, selando a solidão vicária de Jesus que avança desamparado rumo ao sacrifício.',
    life_application: 'Ofereça o seu melhor em amor, apreço e consideração às pessoas enquanto elas estão presentes ao seu lado, sem hesitar em atos nobres de dedicação. Quando enfrentar momentos de desânimo ou fraqueza moral, não se deixe consumir pelo desespero, mas busque no arrependimento sincero a força para se erguer com humildade.'
  },
  {
    book: 'Marcos',
    chapter: 15,
    section_order: 1,
    section_title: 'O Tribunal de Pilatos e o Sacrifício no Gólgota: O Julgamento Iníquo, a Cruz Erguida e o Véu Fendido',
    verse_range: '1-47',
    biblical_text: 'Entrega formal pela alvorada ao governador romano Pôncio Pilatos, com o silêncio sereno de Jesus causando espanto perante o rol de acusações; concessão habitual da Páscoa onde o magistrado sugere soltar o Rei dos judeus mas a multidão instigada clama pela libertação do sedicioso Barrabás e exige a crucifixão do Inocente; açoite penal romano, condução ao pretório com zombaria de soldados vestindo-O de púrpura, cingindo-O de coroa de espinhos e prestando homenagens farsescas com pancadas na cabeça; marcha em direção ao Gólgota requisitando o auxílio de Simão de Cirene para transportar a trave; crucificação na terceira hora recusando vinho mirrado para anestesiar a dor; repartição das vestes sob sorteio e aposição do título de condenação régia; insultos contínuos de transeuntes, líderes sacerdotais e dos dois transgressores que ladeavam a cruz; trevas densas cobrindo a região da hora sexta até à nona hora; clamor lancinante com as palavras aramaicas do Salmo 22 indagando pelo desamparo; brado vigoroso e exalação do último suspiro; ruptura integral de alto a baixo do véu sagrado do templo; declaração convicta do oficial romano centurião afirmando que este homem era verdadeiramente Filho de Deus; presença fiel e distante de mulheres galileias que O serviam; e a intervenção corajosa de José de Arimateia requerendo o cadáver a Pilatos, envolvendo-o em lençol de linho limpo e depositando-o em sepulcro escavado na rocha, vedado por pesada pedra sob o olhar atento de Maria Madalena e Maria mãe de José.',
    exposition: 'Marcos 15 atinge o ápice soteriológico e dramático do Evangelho com a crucifixão do Justo. O silêncio perante o tribunal e a recusa do entorpecente evidenciam a aceitação consciente do sofrimento em obediência vicária; o véu do santuário rasgado anuncia o colapso da exclusividade cultual e a abertura do acesso pleno a Deus, enquanto a confissão inaugural do centurião pagão reconhece a glória divina não no triunfo militar imperial, mas na entrega humilde do Crucificado.',
    life_application: 'Mantenha a firmeza dos seus valores éticos e a serenidade da sua voz quando confrontado com injustiças, calúnias ou pressões desmedidas do meio social. Encontre na dignidade do perdão e na coragem sacrificial a força para suportar momentos de contradição com nobreza e fé inabalável.'
  },
  {
    book: 'Marcos',
    chapter: 16,
    section_order: 1,
    section_title: 'A Ressurreição Triunfante e o Envio aos Confins da Terra: O Sepulcro Aberto e a Confirmação da Palavra',
    verse_range: '1-20',
    biblical_text: 'Ida de Maria Madalena, Maria mãe de Tiago e Salomé ao túmulo ao nascer do sol após o sábado para ungirem o corpo com aromas perfumados; inquietação sobre quem revolveria a colossal pedra da entrada, surpreendidas ao vê-la já deslocada; ingresso na câmara fúnebre e encontro com um jovem resplandecente em vestes alvas à direita causando sobressalto, consolado com a proclamação angelical de que o Crucificado de Nazaré havia ressuscitado e não se encontrava ali; convocação para que avisassem os apóstolos e especialmente a Pedro de que Ele os precederia na Galileia conforme prometido; aparição luminosa primeira a Maria Madalena libertada de tormentos pretéritos, que relata o reencontro aos companheiros em pranto sem obter acolhimento inicial de crença; manifestação com outro semblante a dois viandantes a caminho do campo; apresentação derradeira aos onze durante a refeição repreendendo a dureza de coração em aceitar testemunhos da Sua vitória; outorga da comissão universal para proclamar as boas-novas a toda a criatura, acompanhada por sinais confirmatórios de libertação, restauração de línguas, proteção contra malefícios e imposição restauradora de mãos sobre os enfermos; ascensão sublime do Senhor ao céu assentando-Se em majestade à destra do Criador; e a cooperação dinâmica do Mestre atuante confirmando a mensagem através dos frutos operados pela comunidade apostólica itinerante.',
    exposition: 'Marcos 16 sela o Evangelho consagrando a subversão irrevogável da morte pelo poder da ressurreição. A menção expressa a Pedro restaura o discípulo caído e reata os laços da comunidade esfacelada pelo medo; a Grande Comissão transcende as fronteiras do judaísmo histórico para abraçar a universalidade da criação, revelando que a presença atuante do Cristo vivo não cessou com a Sua elevação gloriosa, mas opera continuamente como dinamismo interior que confirma o anúncio da verdade pelo testemunho fiel.',
    life_application: 'Renove a sua esperança e a sua coragem a cada amanhecer, consciente de que nenhum erro passado ou queda é definitivo quando existe espaço para a restauração sincera. Assuma com ousadia o dever ético e prático de ser um canal de alívio, encorajamento e esperança na vida das pessoas ao seu redor.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'marcos' OR book = 'Marcos') AND chapter = ?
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
    console.log(`✓ Marcos ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 9 a 16 de Marcos...');
seed();
console.log('Livro de Marcos concluído com êxito!');
