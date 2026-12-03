import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Tito',
    chapter: 1,
    section_order: 1,
    section_title: 'A Ordem Eclesiástica em Creta e os Requisitos Morais dos Presbíteros',
    verse_range: '1-16',
    biblical_text: 'Abertura apostólica de Paulo, servo de Deus e apóstolo de Jesus Cristo para a fé dos eleitos e o pleno conhecimento da verdade segundo a piedade, alicerçada na esperança da vida eterna prometida antes dos tempos eternos pelo Deus que não mente e manifestada no tempo devido por meio da pregação confiada por determinação de Deus nosso Salvador; saudação a Tito, verdadeiro filho segundo a fé comum, com graça e paz da parte de Deus Pai e de Cristo Jesus nosso Salvador; explicitação do propósito da missão cretense: colocar em boa ordem as coisas que restavam e constituir presbíteros em cada cidade conforme as instruções dadas; catálogo de requisitos do líder: homem irrepreensível, esposo de uma só mulher, cujos filhos sejam crentes e não acusados de devassidão ou insubordinação; exigência ética para o despenseiro de Deus: não soberbo, não irascível, não dado ao vinho, não violento, não apegado a lucros vergonhosos, antes hospitaleiro, amigo do bem, sóbrio, justo, piedoso, com domínio de si; apego firme à palavra fiel segundo a doutrina para poder encorajar na sã doutrina e refutar os que a contradizem; denúncia urgente de muitos insubmissos, faladores fúteis e enganadores especialmente do grupo da circuncisão aos quais cumpre fechar a boca por transtornarem famílias inteiras ensinando o que não convém por ganância desonesta; citação do profeta cretense Epimênides sobre a indolência e mentira locais; mandato para repreendê-los severamente a fim de que sejam sãos na fé sem dar ouvidos a fábulas judaicas e mandamentos de homens que se desviam da verdade; e a consagração do axioma ético: todas as coisas são puras para os puros mas para os corrompidos e incrédulos nada é puro, pois tanto a mente quanto a consciência deles estão manchadas, professando conhecer a Deus mas negando-O com suas obras.',
    exposition: 'Tito 1 inaugura a consolidação institucional das igrejas urbanas na ilha de Creta em um ambiente cultural hostil e marcado pela decadência moral. Paulo estabelece a integridade do caráter doméstico e a estabilidade emocional como pré-requisitos inegociáveis para a autoridade pastoral, desarticulando o veneno do sectarismo especulativo que mercantilizava a religião; o contraste entre a pureza interior da consciência regenerada e o legalismo exterior desmascara a hipocrisia daqueles cujo discurso ortodoxo é desmentido por práticas moralmente reprováveis.',
    life_application: 'Exija de si mesmo a mesma retidão, honestidade e equilíbrio emocional que você espera dos outros em qualquer posição de coordenação ou influência. Mantenha a clareza e a transparência em suas atitudes diárias, sabendo que a verdadeira autoridade moral se constrói pela integridade das obras e pela coerência com os valores da verdade.'
  },
  {
    book: 'Tito',
    chapter: 2,
    section_order: 1,
    section_title: 'A Pedagogia da Sã Doutrina e a Revelação da Graça Redentora',
    verse_range: '1-15',
    biblical_text: 'Imperativo ordenando a Tito que ensine o que é próprio da sã doutrina estruturando a ética familiar comunitária: os homens idosos devem ser sóbrios, dignos de respeito, sensatos, sãos na fé, no amor e na perseverança; as mulheres idosas semelhantemente devem ter comportamento reverente, não caluniadoras nem escravizadas ao vinho, mestras do bem para instruírem as jovens a amarem os seus maridos e seus filhos, a serem moderadas, puras, dedicadas ao lar, bondosas e sujeitas ao marido para que a palavra de Deus não seja difamada; exortação aos rapazes para que sejam igualmente sensatos em tudo; dever de Tito de apresentar-se pessoalmente como modelo de boas obras com integridade no ensino, nobreza e linguagem irrepreensível para que o adversário seja envergonhado não tendo nenhum mal a dizer a nosso respeito; instruções aos servos para serem obedientes aos seus senhores agradando-os em tudo, não contradizendo nem defraudando antes demonstrando fidelidade cabal para adornarem em tudo a doutrina de Deus nosso Salvador; proclamação gloriosa: porquanto a graça de Deus se manifestou salvadora a todos os seres humanos, educando-nos para que, renunciando à impiedade e às paixões mundanas, vivamos no presente século de maneira sensata, justa e piedosa; aguardo confiante da bendita esperança e do aparecimento glorioso do grande Deus e nosso Salvador Jesus Cristo, o qual a Si mesmo se entregou por nós para nos resgatar de toda iniquidade e purificar para Si um povo exclusivamente Seu zeloso de boas obras; e o encargo final: proclama estas coisas, exorta e repreende com toda autoridade sem permitir que ninguém te menospreze.',
    exposition: 'O segundo capítulo vincula a sã teologia à prática harmoniosa da convivência geracional e social. Paulo transforma o cotidiano ordinário do lar e do trabalho escravo da antiguidade em solo litúrgico de adorno do Evangelho; a epifania da graça divina não é descrita como salvo-conduto libertino, mas como pedagogia moralizante que ensina a autodisciplina no presente século sob a expectativa radiante da parusia cósmica de Cristo, cujo sacrifício tem como propósito a constituição de um povo fervoroso na prática de boas ações.',
    life_application: 'Pratique a sabedoria, a moderação e o respeito mútuo nas relações com pessoas de diferentes faixas etárias e contextos familiares ou de trabalho. Permita que os valores nobres que você professa orientem a sua conduta diária, afastando-se de hábitos prejudiciais e dedicando a sua energia a projetos e atitudes que construam o bem comum.'
  },
  {
    book: 'Tito',
    chapter: 3,
    section_order: 1,
    section_title: 'O Resgate pela Misericórdia, a Renovação no Espírito e o Cuidado com as Boas Obras',
    verse_range: '1-15',
    biblical_text: 'Recomendação pastoral de lembrar à comunidade a submissão aos governantes e autoridades, a obediência civil diligente e a prontidão permanente para toda boa obra; mandamento de não caluniar a ninguém, ser pacífico, amável e demonstrar perfeita mansidão para com todos os homens; recordação lúcida de nossa condição passada de insensatos, desobedientes, desgarrados, escravizados a paixões e prazeres diversos, vivendo na malícia e na inveja, odiosos e odiando-nos uns aos outros; proclamação do triunfo soteriológico: quando porém se manifestou a bondade e o amor de Deus nosso Salvador para com os homens, Ele nos salvou não por obras de justiça praticadas por nós mas segundo a Sua imensa misericórdia mediante o lavar da regeneração e da renovação operadas pelo Espírito Santo que Ele derramou abundantemente sobre nós por Jesus Cristo nosso Salvador, a fim de que justificados por Sua graça nos tornássemos herdeiros segundo a esperança da vida eterna; palavra fiel que Tito deve asseverar com insistência para que os que creem em Deus se apliquem com zelo à prática das boas obras as quais são excelentes e proveitosas à sociedade; repúdio enfático a questões tolas, genealogias, controvérsias e disputas a respeito da Lei por serem inúteis e fúteis; instrução para advertir uma e duas vezes o homem divisionista que causa facções, evitando-o caso persista por saber que tal indivíduo se perverteu e peca condenado pela própria consciência; planos práticos para o envio de Ártemas ou Tíquico instando Tito a ir ao seu encontro em Nicópolis onde decidiu passar o inverno; encargo de prover diligentemente a viagem de Zenas o jurista e de Apolo sem que nada lhes falte; determinação para que os crentes aprendam a aplicar-se às boas obras nas necessidades urgentes para não serem infrutíferos; e as saudações carinhosas de todos os companheiros: A graça seja com todos vós. Amém.',
    exposition: 'Tito 3 coroa a epístola combinando cidadania responsável, soteriologia da regeneração e utilidade social comunitária. O apóstolo desarma a hostilidade contra a sociedade pagã relembrando o estado anterior de alienação moral superado exclusivamente pela graça compassiva e regeneradora do Espírito Santo; as boas obras são elevadas à condição de evidência orgânica da salvação, enquanto o sectarismo belicoso e os debates estéreis são categoricamente excluídos da comunidade fraterna.',
    life_application: 'Mantenha uma atitude de respeito cívico, cordialidade e espírito colaborativo no ambiente social em que você vive e trabalha. Evite disputas inúteis, polarizações rancorosas e discussões vazias, focando o seu tempo e a sua dedicação na resolução prática de problemas e no amparo a quem passa por reais necessidades.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'tito' OR book = 'Tito') AND chapter = ?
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
    console.log(`✓ Tito ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 3 de Tito...');
seed();
console.log('Epístola a Tito selada integralmente com sucesso!');
