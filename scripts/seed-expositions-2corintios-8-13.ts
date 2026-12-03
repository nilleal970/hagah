import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '2 Coríntios',
    chapter: 8,
    section_order: 1,
    section_title: 'A Graça da Generosidade e a Transparência Financeira: O Exemplo da Macedônia e a Pobreza Enriquecedora de Cristo',
    verse_range: '1-24',
    biblical_text: 'Testemunho comovente sobre a graça de Deus operante nas igrejas da Macedônia que, em meio a severa tribulação e extrema pobreza, transbordaram em abundância de alegria e rica generosidade solidária; relato de que deram voluntariamente segundo suas posses e até acima de sua capacidade, suplicando com insistência o privilégio de participar do socorro aos santos de Jerusalém, entregando-se primeiramente ao Senhor e depois aos apóstolos pela vontade divina; exortação a Tito para completar em Corinto a mesma obra graciosa, instando a comunidade que já abunda em fé, palavra, ciência, zelo e afeto a sobressair igualmente nessa graça generosa; apelo motivado pelo amor sincero e não por imposição imperativa, evocando a dádiva insuperável de Jesus Cristo que, sendo rico, por amor de vós se fez pobre para que pela Sua pobreza vos tornásseis ricos; conselho prático para completarem a disposição iniciada no ano anterior, afirmando que a oferta é aceita segundo o que se tem e não segundo o que não se tem; princípio de equidade mútua onde a abundância presente supra a escassez alheia para que haja equilíbrio conforme o maná no deserto; e o envio prudente de Tito juntamente com o irmão elogiado no Evangelho e mensageiros das igrejas, administrando a volumosa coleta com absoluto zelo para evitar qualquer suspeita ou censura perante o Senhor e perante os homens.',
    exposition: '2 Coríntios 8 estabelece a teologia bíblica da mordomia e da generosidade desinteressada, desvinculando o ato de doar do poder econômico e enraizando-o na resposta graciosa à autodoação sacrificial de Cristo. Paulo formula a igualdade pactual distributiva entre as congregações, ensinando que a partilha material estreita os laços da koinonia e prescrevendo a transparência administrativa inegociável na gestão de recursos financeiros para preservar a honorabilidade eclesiástica no meio social.',
    life_application: 'Pratique a solidariedade e a generosidade ativa como estilo de vida, compreendendo que a disposição sincera em ajudar vale mais do que grandes quantias doadas com desdém. Zele pela integridade, transparência e clareza absoluta na administração de recursos alheios ou de projetos públicos, preservando uma reputação irrepreensível perante a sociedade.'
  },
  {
    book: '2 Coríntios',
    chapter: 9,
    section_order: 1,
    section_title: 'A Semeadura Abundante e o Doador Alegre: O Princípio da Colheita e a Ação de Graças pelo Dom Inefável',
    verse_range: '1-15',
    biblical_text: 'Reconhecimento da prontidão da província da Acaia preparada desde o ano anterior para o socorro dos santos, elogiando o zelo que estimulou a muitos irmãos; envio prévio de cooperadores para recolherem a bênção prometida com antecedência para que se apresente como generosidade espontânea e não como extorsão forçada; enunciação do axioma espiritual e ético da semeadura: aquele que semeia com escassez também com escassez colherá, e aquele que semeia com fartura com fartura também colherá; preceito áureo sobre a voluntariedade da partilha estabelecendo que cada um contribua segundo resolveu no seu próprio coração, não com tristeza nem por constrangimento ou coação externa, pois Deus ama a quem doa com alegria jubilosa; proclamação de que Deus é poderoso para fazer abundar toda a graça a fim de que, tendo sempre toda a suficiência em tudo, transbordeis em toda boa obra conforme o salmo do justo que distribui aos indigentes permanecendo a sua justiça para sempre; certeza de que Aquele que supre semente ao semeador e pão para o sustento multiplicará a semeadura aumentando os frutos da justiça; e a celebração do impacto espiritual da generosidade que não apenas supre a carência dos santos mas redunda em multidão de ações de graças a Deus e orações fervorosas de intercessão mútua, culminando na doxologia solene: graças a Deus pelo Seu dom inefável.',
    exposition: 'O nono capítulo coroa o tratado paulino da liberalidade cristã conectando a semeadura material ao ciclo inesgotável da graça cósmica de Deus. A exigência da alegria íntima na contribuição liberta a prática comunitária do legalismo e da barganha psicológica, estabelecendo que a verdadeira suficiência deriva da providência divina que capacita o doador a multiplicar a beneficência, convertendo o alívio da miséria humana num hino doxológico universal de adoração ao Criador.',
    life_application: 'Ajude as pessoas sem amargura, reclamações ou segundas intenções de exibição pessoal, encontrando satisfação íntima e autêntica no ato de fazer o bem. Confie na providência honesta da vida e lembre-se de que quanto mais você semear bondade, empatia e integridade ao seu redor, mais rica e frutuosa será a sua convivência com os outros.'
  },
  {
    book: '2 Coríntios',
    chapter: 10,
    section_order: 1,
    section_title: 'As Armas da Justiça e a Destruição de Fortalezas: A Autoridade Edificadora e a Medida da Glória no Senhor',
    verse_range: '1-18',
    biblical_text: 'Rogo pessoal de Paulo pela mansidão e brandura de Cristo, enfrentando a insinuação dos detratores que o acusam de ser humilde quando presente e ousado quando ausente; súplica para que quando estiver presente não seja obrigado a atuar com severidade resoluta contra os que supõem que a liderança apostólica age segundo critérios mundanos; afirmação vigorosa de que embora vivendo na carne não militamos segundo a carne, pois as armas de nossa milícia não são carnais mas poderosas em Deus para a demolição de fortalezas arrogantes; destruição contundente de sofismas ardilosos e de toda altivez intelectual que se levanta soberba contra o verdadeiro conhecimento de Deus, levando cativo todo pensamento à obediência de Cristo; advertência àqueles que julgam as coisas pelas aparências externas, asseverando que quem se julga de Cristo deve reconhecer que os apóstolos também o são; defesa serena de sua autoridade concedida pelo Senhor para edificação e não para destruição da comunidade; refutação às críticas que rotulam suas cartas de pesadas e enérgicas contrapondo sua presença corpórea fraca e sua palavra desprezível, alertando que o que é por cartas ausente será exatamente em atos quando presente; recusa categórica de classificar-se ou comparar-se com indivíduos complacentes que se autoelogiam medindo-se por seus próprios parâmetros provincianos sem entendimento; modéstia no campo de trabalho não se gloriando além da medida mas alcançando os limites demarcados por Deus chegando até Corinto; e a consagração do princípio supremo: quem se gloria glorie-se no Senhor, pois não é aprovado quem a si mesmo se louva mas aquele a quem o Senhor recomenda.',
    exposition: '2 Coríntios 10 inicia a densa apologia paulina contra os invasores carnais que perturbavam a igreja de Corinto com retórica sofística e pretensões autoritárias. O apóstolo redefine o combate espiritual transferindo a batalha para o âmbito do desarmamento ideológico e cognitivo dos preconceitos humanos que aprisionam a mente; a autoridade legítima no Reino é delimitada estritamente pela sua capacidade de edificar vidas e apoiar os crentes, desmascarando a futilidade da autopromoção ante a aprovação irrevogável de Deus.',
    life_application: 'Não recorra a agressões verbais, manipulações ou artifícios desleais para defender as suas opiniões, usando antes a força serena da verdade, do bom senso e da argumentação ética. Evite a armadilha de viver se comparando com os outros ou buscando autopromoção vaidosa, mantendo a modéstia e deixando que a qualidade das suas ações fale por você.'
  },
  {
    book: '2 Coríntios',
    chapter: 11,
    section_order: 1,
    section_title: 'O Zelo Apostólico e o Triunfo na Fraqueza: O Desmascaramento dos Falsos Mestres e o Catálogo dos Sofrimentos',
    verse_range: '1-33',
    biblical_text: 'Pedido de tolerância pastoral perante um pouco de sua insensatez retórica, movido por zelo sagrado de haver desposado a comunidade a um único esposo para apresentá-la como virgem pura a Cristo; receio legítimo de que assim como a serpente enganou Eva com astúcia as mentes dos fiéis se corrompam apartando-se da simplicidade e pureza messiânicas ao tolerarem pregadores de outro Jesus, outro espírito ou outro evangelho; afirmação de não ser em nada inferior aos tais superapóstolos, pois ainda que indouto na eloqüência oratória não o é no conhecimento profundo manifestado abertamente a todos; defesa de haver pregado gratuitamente rebaixando-se para que fossem exaltados, mantido por igrejas da Macedônia para não lhes ser pesado; determinação de manter essa glória nas regiões da Acaia para cortar a ocasião aos que buscam pretexto de igualdade; denúncia implacável dos falsos apóstolos qualificados como obreiros fraudulentos mascarados em apóstolos de Cristo, sem surpresa pois o próprio Satanás se disfarça em anjo de luz e seus ministros em servidores da justiça tendo fim conforme suas obras; aceitação irônica de gloriar-se segundo a carne ante a complacência com que toleram tiranos que os escravizam, devoram seus bens e os esbofeteiam no rosto; reivindicação de credenciais patriarcais: hebreu, israelita, descendência de Abraão e muito mais ministro de Cristo; catálogo impressionante de tribulações: prisões abundantes, incontáveis açoites, perigos de morte frequentes, cinco vezes quarenta açoites menos um recebidos dos judeus, três vezes fustigado com varas romanas, apedrejamento em Listra, três naufrágios em alto-mar passando noite e dia no abismo; perigos em rios, salteadores, patrícios, gentios, na cidade, no deserto, no mar e entre falsos irmãos; canseiras, fadigas, vigílias contínuas, fome, sede, jejuns repetidos, frio rigoroso e nudez; preocupação diária constante e solicitude premente por todas as igrejas congregando dor empática com quem fraqueja e se escandaliza; e a fuga humilhante em cesto arriado pela muralha de Damasco escapando do governador do rei Aretas, glorificando-se exclusivamente nas coisas que revelam sua fraqueza humana.',
    exposition: 'O décimo primeiro capítulo constrói a mais dramática e contundente apologia ministerial da antiguidade cristã, desferindo um golpe demolidor contra o triunfalismo narcisista dos líderes sectários. Ao contrastar a exploração abusiva praticada pelos impostores religiosos com a sua própria biografia crivada de cicatrizes, açoites e desvelo pastoral desinteressado, Paulo inverte radicalmente os cânones imperiais da dignidade pública, transformando o inventário de humilhações no selo irrefutável de sua legitimidade com Cristo crucificado.',
    life_application: 'Mantenha vigilância crítica contra discursos excessivamente pomposos, líderes manipuladores ou promessas fáceis que desvirtuam a simplicidade do bem e exploram a boa-fé das pessoas. Aprenda a reconhecer a verdadeira estatura moral daqueles que servem com fidelidade silenciosa, sacrifício sincero e compaixão autêntica pelas dores alheias.'
  },
  {
    book: '2 Coríntios',
    chapter: 12,
    section_order: 1,
    section_title: 'O Arrebatamento ao Terceiro Céu e o Espinho na Carne: A Suficiência da Graça e o Poder Aperfeiçoado na Fraqueza',
    verse_range: '1-21',
    biblical_text: 'Necessidade forçada de gloriar-se passando às visões sublimes e revelações do Senhor, narrando em terceira pessoa a experiência de um homem em Cristo que há catorze anos foi arrebatado até ao terceiro céu — se no corpo ou fora do corpo Deus o sabe; constatação de haver sido elevado ao paraíso celestial ouvindo palavras inefáveis que ao ser humano não é lícito pronunciar; determinação de gloriar-se nesse homem espiritual mas abstendo-se de vanglória própria senão nas fraquezas pessoais para que ninguém o avalie além do que vê e ouve dele; concessão providencial de um espinho na carne qual mensageiro de Satanás para esbofeteá-lo a fim de não se ensoberbecer com a grandeza extraordinária das revelações recebidas; relato das três súplicas fervorosas dirigidas ao Senhor para que afastasse dele aquele sofrimento; resposta soberana e libertadora de Cristo: A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza; assentimento jubiloso de Paulo declarando preferir gloriar-se com extrema alegria nas suas debilidades para que sobre ele repouse o poder dinâmico de Cristo; regozijo consciente nas fraquezas, injúrias, necessidades prementes, perseguições e angústias por amor de Cristo, selando o axioma imorredouro: quando sou fraco, então é que sou forte; reconhecimento de ter agido como insensato forçado pela omissão dos próprios coríntios que deviam tê-lo elogiado por haver manifestado os sinais autênticos do apostolado entre eles com prodígios e perseverança; anúncio da prontidão para uma terceira visita sem ser-lhes gravoso, pois não busca os seus bens materiais mas a eles próprios como pai que entesoura para os filhos; disposição em gastar-se e ser consumido por suas almas; refutação à desconfiança de haver usado de astúcia no envio de Tito; e o temor pastoral de encontrá-los em desordens, contendas, murmurações e imoralidades não arrependidas na sua chegada.',
    exposition: '2 Coríntios 12 atinge o apogeu da teologia paulina da fraqueza através da dialética mística do skolops tê sarki e do paraíso celeste. O apóstolo desmistifica o exibicionismo de experiências transcendentais subordinando todo o êxtase pessoal à pedagogia humilhante do sofrimento crônico que imuniza a alma contra a soberba espiritual; a declaração de que a graça divina é plenamente suficiente redefine o poder do Evangelho, provando que a força regeneradora de Deus opera com eficácia máxima precisamente onde a autosuficiência e o vigor humanos entram em colapso.',
    life_application: 'Não permita que dificuldades físicas, limitações temporais ou dores crônicas paralisem a sua utilidade ou façam você perder a esperança. Acolha com serenidade a verdade de que a graça de Deus é suficiente para amparar a sua caminhada, encontrando na humildade e na superação das próprias fraquezas a força real para fazer o bem aos outros.'
  },
  {
    book: '2 Coríntios',
    chapter: 13,
    section_order: 1,
    section_title: 'O Autoexame da Fé e a Bênção Trinitária: A Prova da Verdade, o Aperfeiçoamento e a Comunhão da Paz',
    verse_range: '1-14',
    biblical_text: 'Anúncio solene de sua terceira ida à comunidade de Corinto aplicando o preceito jurídico da Torá de que toda a palavra e acusação se estabelecerá pelo depoimento de duas ou três testemunhas fidedignas; advertência prévia e firme de que na sua chegada não poupará transgressores impenitentes para apresentar a prova incontestável de que Cristo verdadeiramente fala por seu intermédio, o qual não é impotente perante eles mas poderoso no meio deles; constatação de que embora tenha sido crucificado em virtude de fraqueza humana Cristo vive ressurreto pelo soberano poder de Deus, participando os apóstolos de Sua debilidade para com Ele viverem pelo poder divino em benefício da comunidade; imperativo pastoral do autoexame rigoroso: examinai-vos a vós mesmos se realmente estais na fé; provai-vos a vós mesmos; censura à falta de discernimento daqueles que não reconhecem que Jesus Cristo habita em seus corações a menos que já estejam reprovados; confiança plena de que reconhecerão a aprovação da missão apostólica; oração sincera a Deus para que não façam mal algum, não para demonstrar a autoridade dos mestres mas para que pratiquem o bem com integridade ainda que os obreiros pareçam desprovidos de prestígio; consagração do princípio basilar: nada podemos contra a integridade da verdade senão em favor da própria verdade; regozijo em parecer fraco contanto que a congregação esteja espiritualmente fortalecida, sendo esse o objeto de contínuas preces: o vosso cabal aperfeiçoamento moral; justificação do envio destas instruções escritas antecipadas para não precisar agir com dureza ao chegar no exercício da autoridade conferida para edificação; e a despedida enternecedora exortando ao regozijo, à restauração madura, ao consolo mútuo, à harmonia de sentimentos e à paz compartilhada, assegurando a presença do Deus do amor e da paz com o ósculo santo de todos os santos, selada pela bênção canônica suprema: A graça do Senhor Jesus Cristo, o amor de Deus e a comunhão do Espírito Santo sejam com todos vós.',
    exposition: 'O encerramento da Segunda Epístola aos Coríntios sela o mais comovente e rigoroso tratado sobre a integridade ministerial e a pedagogia comunitária. Paulo renuncia ao triunfo autoritário exterior afirmando a submissão absoluta de sua liderança à primazia inegociável da verdade; o chamado ao autoexame interior transfere o foco da crítica destrutiva aos líderes para a responsabilidade ética do crente diante de Cristo, culminando na majestosa bênção trinitária que enraíza a comunhão fraterna na plenitude do ser divino.',
    life_application: 'Faça pausas regulares para avaliar com sinceridade a sua própria conduta, corrigindo incoerências antes de apontar falhas no comportamento dos seus semelhantes. Promova a harmonia, o consolo e a paz nos ambientes que você frequenta, vivendo com a certeza de que a verdade, o amor e a cooperação mútua sempre vencem qualquer adversidade.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '2 corintios' OR book = '2 Coríntios') AND chapter = ?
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
    console.log(`✓ 2 Coríntios ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 8 a 13 de 2 Coríntios...');
seed();
console.log('Segunda Epístola aos Coríntios selada integralmente com sucesso!');
