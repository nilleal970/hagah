import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '2 Pedro',
    chapter: 1,
    section_order: 1,
    section_title: 'A Participação na Natureza Divina, a Escala das Virtudes e a Palavra Profética',
    verse_range: '1-21',
    biblical_text: 'Abertura apostólica de Simão Pedro, servo e apóstolo de Jesus Cristo, aos que alcançaram fé igualmente preciosa na justiça de nosso Deus e Salvador Jesus Cristo com graça e paz multiplicadas no pleno conhecimento; proclamação de que o Seu divino poder nos concedeu tudo quanto diz respeito à vida e à piedade por meio do conhecimento dAquele que nos chamou para a Sua própria glória e virtude pelas quais nos têm sido doadas as Suas preciosas e grandiosas promessas para que por elas vos torneis participantes da natureza divina fugindo da corrupção que pela cobiça existe no mundo; exortação a aplicar toda a diligência acrescentando à fé a virtude, à virtude o conhecimento, ao conhecimento o domínio próprio, ao domínio próprio a perseverança, à perseverança a piedade, à piedade a fraternidade e à fraternidade o amor; garantia de que estas qualidades existindo em abundância não vos deixarão inativos nem infrutíferos no pleno conhecimento de Cristo, advertindo que quem não as possui é cego e míope esquecendo a purificação de seus antigos pecados; imperativo de empenhar-se ainda mais por firmar a vossa vocação e eleição pois fazendo isto jamais tropeçareis com ampla entrada no Reino eterno de nosso Senhor e Salvador Jesus Cristo; determinação de sempre recordar estas coisas enquanto estiver na tenda corporal sabendo que a sua partida está próxima conforme Cristo revelou; defesa do testemunho histórico não fundado em mitos artificialmente arquitetados mas na condição de testemunhas oculares da Sua majestade no monte santo ao receber de Deus Pai honra e glória pela voz sublime: Este é o meu Filho amado em quem me comprazo; e a consagração da palavra profética mais firme à qual fazeis bem em atentar como a uma candeia que brilha em lugar tenebroso até que rompa o dia e a estrela da alva nasça em vossos corações, cientes de que nenhuma profecia das Escrituras decorre de elucidação particular porquanto nenhuma profecia jamais foi proferida por vontade humana mas homens falaram da parte de Deus impelidos pelo Espírito Santo.',
    exposition: '2 Pedro 1 formula o testamento formativo e epistemológico de Pedro combatendo o indiferentismo ético e o relativismo doutrinário. O apóstolo desdobra o dinamismo regenerador das promessas divinas através de uma progressão virtuosa inquebrantável (sorites) que culmina no amor ágape, ancorando a autoridade eclesial não na mitologia especulativa helênica, mas na historicidade empírica da Transfiguração e na inspiração pneumatológica contínua das Escrituras proféticas.',
    life_application: 'Não encare a sua vida moral ou espiritual como algo estático, buscando evoluir continuamente e acrescentando disciplina, paciência, autocontrole e fraternidade em suas atitudes diárias. Alicerce as suas certezas em princípios duradouros e comprovados pelo tempo, mantendo-se fiel aos seus valores e resistindo a ilusões ou conveniências passageiras.'
  },
  {
    book: '2 Pedro',
    chapter: 2,
    section_order: 1,
    section_title: 'O Alerta contra os Falsos Mestres, os Juízos do Passado e a Ilusão da Falsa Liberdade',
    verse_range: '1-22',
    biblical_text: 'Advertência quanto ao surgimento de falsos profetas e falsos mestres que introduzirão heresias destruidoras negando o Soberano que os resgatou atraindo sobre si rápida ruína; reprovação de que muitos seguirão suas práticas dissolutas pelas quais o caminho da verdade será difamado explorando os fiéis com discursos fingidos movidos pela avareza cuja condenação antiga não tarda; demonstração dos julgamentos de Deus no passado: a não poupança dos anjos rebeldes precipitados no abismo de trevas reservados para o juízo; o juízo do mundo antigo submergido pelo dilúvio preservando Noé pregoeiro da justiça com outras sete pessoas; a condenação das cidades de Sodoma e Gomorra reduzidas a cinzas postas como exemplo aos ímpios enquanto resgatava o justo Ló aflito pelo procedimento imoral de homens rebeldes ferindo dia após dia a sua alma justa com suas obras iníquas; certeza consoladora de que o Senhor sabe livrar da provação os piedosos e reservar os injustos para serem punidos no dia do juízo especialmente os que seguem a carne em paixões impuras e desprezam a autoridade; desmascaramento desses homens audazes e arrogantes que não temem insultar dignidades celestiais enquanto nem mesmo anjos superiores ousam proferir contra eles juízo injurioso perante o Senhor; comparação desses indivíduos a animais irracionais guiados pelo instinto destinados à captura e destruição; denúncia de banquetes lascivos em pleno dia, olhos repletos de adultério insaciáveis de pecado seduzindo almas inconstantes corações adestrados na avareza filhos da maldição que seguiram o caminho de Balaão filho de Beor seduzido pelo lucro da injustiça repreendido por uma jumenta muda; definição desses mestres como fontes sem água e névoas impelidas pelo vendaval para os quais está reservada a mais densa escuridão; pronunciamento de palavras pomposas e vazias seduzindo nas concupiscências da carne os que mal haviam escapado dos que vivem no erro prometendo-lhes liberdade quando eles próprios são escravos da corrupção, pois cada um é escravo daquilo por quem foi vencido; constatação da gravidade da apostasia afirmando que se depois de escaparem das contaminações do mundo pelo conhecimento do Senhor e Salvador Jesus Cristo forem novamente envolvidos e vencidos o seu estado final torna-se pior do que o inicial, sendo melhor não terem conhecido o caminho da justiça do que desviaram-se do santo mandamento transmitido; e a aplicação do provérbio popular: o cão voltou ao seu próprio vômito e a porca lavada voltou a revolver-se na lama.',
    exposition: 'O segundo capítulo desfere uma repreensão veemente contra os libertinos antinomianos que distorciam a graça para justificar a anarquia moral e a exploração pecuniária das congregações. Pedro invoca os precedentes tipológicos do Pentateuco para evidenciar a infalibilidade do juízo retributivo divino e a fidelidade protetora concedida aos justos, desmascarando a contradição ontológica da pretensa liberdade carnal que não passa de servidão moral e apostasia trágica.',
    life_application: 'Mantenha vigilância crítica contra discursos manipuladores que prometem atalhos fáceis, liberdade sem responsabilidade ou ganhos rápidos desprovidos de esforço e integridade. Proteja a sua consciência de recair em hábitos nocivos e vícios superados, preservando a coerência moral e a firmeza dos seus valores perante as pressões ao seu redor.'
  },
  {
    book: '2 Pedro',
    chapter: 3,
    section_order: 1,
    section_title: 'Os Escarnecedores dos Últimos Dias, o Dia do Senhor e os Novos Céus e Nova Terra',
    verse_range: '1-18',
    biblical_text: 'Declaração da finalidade de sua segunda epístola destinada a despertar a mente sincera por meio da recordação das palavras profetizadas pelos santos profetas e do mandamento do Senhor e Salvador transmitido pelos apóstolos; consciência primordial de que nos últimos dias virão escarnecedores zombando e andando segundo as próprias paixões arguindo sarcasticamente: Onde está a promessa de Sua vinda? Pois desde que os pais dormiram todas as coisas permanecem inalteradas desde o princípio da criação; denúncia de que deliberadamente esquecem que pela palavra de Deus os céus existiram desde a antiguidade e a terra surgiu da água e subsiste por meio da água pelas quais o mundo de então pereceu inundado em águas; declaração de que os céus e a terra presentes pela mesma palavra estão reservados para o fogo guardados para o dia do juízo e da destruição dos ímpios; instrução de que um dia para o Senhor é como mil anos e mil anos como um dia; esclarecimento confortador: o Senhor não retarda a Sua promessa como alguns a julgam demorada antes é longânimo para convosco não querendo que nenhum pereça mas que todos alcancem o arrependimento; anúncio do Dia do Senhor que virá inesperado como ladrão no qual os céus passarão com estrépito estrondoso os elementos abrasados se dissolverão e a terra com as obras que nela existem será exposta; imperativo ético ante a transitoriedade de todas as coisas: que tipo de pessoas deveis ser em santo procedimento e piedade esperando e apressando a vinda do Dia de Deus no qual os céus em chamas se dissolverão e os elementos se fundirão pelo calor; firme esperança ancorada na promessa divina de Novos Céus e Nova Terra onde habita a justiça; apelo para empenhar-se em ser achados por Ele imaculados, irrepreensíveis e em paz; considerar a paciência de nosso Senhor como oportunidade de salvação conforme o amado irmão Paulo escreveu segundo a sabedoria que lhe foi concedida, falando disso em todas as suas cartas nas quais há passagens difíceis de entender que os indoutos e inconstantes deturpam como fazem também com as demais Escrituras para a sua própria perdição; advertência final para guardar-se vigilante a fim de não se deixar arrastar pelo erro dos rebeldes decaindo de sua firmeza; e o encerramento supremo: antes crescei na graça e no conhecimento de nosso Senhor e Salvador Jesus Cristo. A Ele seja a glória agora e até ao dia da eternidade. Amém.',
    exposition: '2 Pedro 3 encerra a epístola rechaçando o imobilismo cósmico dos filósofos cépticos que ridicularizavam a escatologia cristã. Pedro ressignifica a aparente demora da parusia não como inércia divina, mas como tempo de graça concedido à conversão humana; a dissolução purificadora do cosmos sob o fogo escatológico inaugura a regeneração cósmica dos Novos Céus e Nova Terra reconciliados com a justiça moral, enquanto o reconhecimento canônico das cartas paulinas coroa a unidade apostólica e convoca à vigilância contra distorções ideológicas.',
    life_application: 'Não confunda a paciência e a serenidade dos processos da vida com inércia ou falta de propósito, aproveitando o tempo presente como oportunidade preciosa para amadurecer, corrigir falhas e fazer o bem. Mantenha os olhos voltados para princípios que constroem a justiça, a paz e a esperança sólida, investindo continuamente em seu aprendizado e evolução pessoal.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '2 pedro' OR book = '2 Pedro') AND chapter = ?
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
    console.log(`✓ 2 Pedro ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 3 de 2 Pedro...');
seed();
console.log('Segunda Epístola de Pedro selada integralmente com sucesso!');
