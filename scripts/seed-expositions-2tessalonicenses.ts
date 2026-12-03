import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '2 Tessalonicenses',
    chapter: 1,
    section_order: 1,
    section_title: 'A Paciência nas Perseguições e a Retidão do Julgamento Divino',
    verse_range: '1-12',
    biblical_text: 'Abertura apostólica de Paulo, Silvano e Timóteo à igreja dos tessalonicenses com votos de graça e paz; dever contínuo de render graças a Deus pelo crescimento vigoroso da fé comunitária e pelo amor mútuo que transborda entre todos; glória declarada nas igrejas de Deus pela perseverança e fidelidade demonstradas em meio a todas as perseguições e provações suportadas; evidência manifesta do justo julgamento de Deus tornando os fiéis dignos do Seu Reino pelo qual padecem; garantia da retidão divina em retribuir aflição aos que afligem e conceder alívio aos atribulados conjuntamente com os apóstolos na revelação do Senhor Jesus descendo do céu com labaredas de fogo e Seus poderosos anjos para exercer justiça sobre os que rejeitam a Deus e desobedecem ao Evangelho; sentença de banimento da presença gloriosa do Senhor e da força de Sua majestade no dia em que vier para ser glorificado em Seus santos e admirado por quantos creram; e oração constante para que o Deus Todo-Poderoso torne a comunidade digna de Sua vocação cumprindo todo propósito de bondade e operando a fé com poder para glorificação mútua do nome do Senhor Jesus.',
    exposition: '2 Tessalonicenses 1 reafirma a justiça distributiva e compensatória de Deus perante o sofrimento inocente provocado pela opressão hostil. O apóstolo desmistifica o desamparo social ao garantir que as agruras suportadas pela fé não são abandono divino, mas forja pedagógica de maturidade moral que encontrará resolução definitiva e alívio na parusia messiânica, restaurando a ordem moral cósmica.',
    life_application: 'Mantenha a firmeza de caráter, a dignidade e a serenidade ao enfrentar hostilidades, mal-entendidos ou pressões injustas em seu cotidiano. Confie na justiça moral da história e na fidelidade da vida, permitindo que as dificuldades amadureçam a sua perseverança e aprofundem o seu amor sincero pelas pessoas ao redor.'
  },
  {
    book: '2 Tessalonicenses',
    chapter: 2,
    section_order: 1,
    section_title: 'O Mistério da Iniquidade e a Firmeza na Verdade Apostólica',
    verse_range: '1-17',
    biblical_text: 'Apelo pastoral quanto à vinda de nosso Senhor Jesus Cristo e à nossa reunião com Ele para que ninguém se deixe abalar facilmente na mente nem se perturbe por espírito, palavra ou carta supostamente apostólica proclamando que o Dia do Senhor já chegou; advertência contra enganos de qualquer espécie esclarecendo que aquele dia não virá sem que primeiro ocorra a apostasia e seja revelado o homem da iniquidade, o filho da perdição; caracterização do adversário que se opõe e se ergue contra tudo o que se chama Deus ou é objeto de culto assentando-se no santuário ostentando-se como se fosse o próprio Deus; lembrança das instruções transmitidas verbalmente quanto àquilo que presentemente o detém até ser revelado em seu tempo apropriado; constatação de que o mistério da iniquidade já opera em segredo restando apenas que aquele que o detém seja afastado do meio; aniquilamento profético do iníquo a quem o Senhor Jesus destruirá com o sopro de Sua boca e dissipará com o resplendor de Sua vinda; atuação do adversário respaldada pela eficácia satânica com prodígios mentirosos e sedução da injustiça sobre os que perecem por recusarem o amor da verdade que os salvaria; firme convicção de graças a Deus pela escolha da comunidade desde o princípio para a salvação pela santificação do Espírito e fé na verdade; imperativo para permanecer firmes guardando as tradições ensinadas; e oração pedindo que o Senhor Jesus Cristo e Deus Pai confortem os corações e os confirmem em toda boa obra e palavra.',
    exposition: 'O segundo capítulo desmantela o histerismo escatológico e a manipulação fanática que desestabilizavam a congregação através de boatos apocalípticos. Paulo estabelece um roteiro histórico de sobriedade e discernimento demonstrando que a usurpação do poder opressor e o engano ideológico atingirão um ápice antes de sua aniquilação pela verdade; o antídoto contra o engodo espiritual repousa na adesão racional e fiel à mensagem proclamada e na integridade prática de conduta.',
    life_application: 'Não se deixe perturbar nem guiar por alarmismos, notícias falsas ou discursos apocalípticos que exploram o medo e a instabilidade emocional alheia. Mantenha os pés firmes na realidade e na verdade verificável, desenvolvendo discernimento lúcido e concentrando as suas energias na prática de obras construtivas e pacificadoras.'
  },
  {
    book: '2 Tessalonicenses',
    chapter: 3,
    section_order: 1,
    section_title: 'A Ética do Trabalho Honesto, a Disciplina Comunitária e a Bênção da Paz',
    verse_range: '1-18',
    biblical_text: 'Súplica final de oração para que a palavra do Senhor se propague com rapidez e seja acolhida com honra, com livramento de pessoas perversas e mal-intencionadas porquanto a fé não é pertença de todos; certeza na fidelidade do Senhor que guardará e fortalecerá contra o maligno; confiança no cumprimento das orientações morais transmitidas; oração para que o Senhor dirija os corações ao amor de Deus e à perseverança de Cristo; determinação expressa em nome do Senhor Jesus para afastar-se de qualquer irmão que viva desordenadamente fora do padrão transmitido; lembrança do exemplo prático deixado pelos apóstolos que não comeram o pão de ninguém gratuitamente antes trabalharam com fadiga e esforço dia e noite para não serem pesados a ninguém; autoridade pastoral que prefere oferecer-se como modelo de sobriedade a ser imitado; prescrição categórica da regra áurea do labor: se alguém não quer trabalhar também não coma; advertência perante a notícia de que alguns andam ociosos e desregrados sem trabalhar imiscuindo-se na vida alheia; ordem firme a esses indivíduos para que trabalhando silenciosamente comam o seu próprio pão com dignidade; apelo aos demais irmãos para que não desfaleçam de praticar o bem; instrução de disciplina fraterna sem tratar o recalcitrante como inimigo mas admoestando-o como irmão amado; e a bênção canônica suprema: O próprio Senhor da paz vos conceda a paz em todo tempo e em todas as formas. O Senhor seja com todos vós. Amém.',
    exposition: '2 Tessalonicenses 3 consagra a valorização do trabalho diligente como pilar ético inegociável da convivência cristã e combate a preguiça espiritualizada que se camuflava sob pretextos escatológicos. O apóstolo vincula a dignidade humana à responsabilidade produtiva e ao sustento honesto das próprias necessidades, prescrevendo a pedagogia restauradora da advertência fraterna para preservar a harmonia da comunidade sob a custódia da paz divina.',
    life_application: 'Dedique-se às suas obrigações e ocupações profissionais com seriedade, zelo e honestidade, sem depender parasitariamente do esforço de terceiros nem se intrometer em questões alheias. Persevere em fazer o bem a todos, promovendo ambientes pacíficos, produtivos e acolhedores onde quer que você atue.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '2 tessalonicenses' OR book = '2 Tessalonicenses') AND chapter = ?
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
    console.log(`✓ 2 Tessalonicenses ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 3 de 2 Tessalonicenses...');
seed();
console.log('Segunda Epístola aos Tessalonicenses selada integralmente com sucesso!');
