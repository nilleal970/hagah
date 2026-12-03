import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '1 Tessalonicenses',
    chapter: 1,
    section_order: 1,
    section_title: 'A Fé Ativa, o Amor Dedicado e o Testemunho Notável dos Tessalonicenses',
    verse_range: '1-10',
    biblical_text: 'Abertura apostólica de Paulo, Silvano e Timóteo expressando contínuas ações de graças diante de Deus; recordação da operosidade da fé, do esforço motivado pelo amor e da firmeza da esperança na presença do Senhor; a convicção da eleição divina evidenciada não apenas em palavras, mas em poder, no Espírito Santo e em plena convicção; a transformação da comunidade que, acolhendo a mensagem em meio a severas tribulações com júbilo espiritual, tornou-se modelo exemplar para todos os crentes na Macedônia e na Acaia; e a repercussão pública do abandono dos ídolos para servir ao Deus vivo e aguardar dos céus o Seu Filho ressurreto.',
    exposition: '1 Tessalonicenses 1 celebra o impacto regenerador do Evangelho em uma comunidade urbana recém-estabelecida. A autenticidade da fé comunitária não repousa em abstrações conceituais, mas na tríade da fidelidade ativa, afeto sacrificial e expectativa confiante, demonstrando que a coerência de vida é a forma mais convincente de comunicação da verdade.',
    life_application: 'Permita que as suas convicções morais se traduzam em atitudes práticas de generosidade, cooperação e serviço diário ao próximo. Mantenha um testemunho transparente e sereno, transformando momentos de dificuldade em oportunidades para inspirar esperança e equilíbrio ao seu redor.'
  },
  {
    book: '1 Tessalonicenses',
    chapter: 2,
    section_order: 1,
    section_title: 'A Pureza de Motivações no Ministério Pastoral e o Cuidado Paternal',
    verse_range: '1-20',
    biblical_text: 'Defesa da integridade do ministério apostólico em Tessalônica após os ultrajes sofridos em Filipos; atuação despida de engano, motivos impuros ou discursos lisonjeiros com propósitos gananciosos; recusa de exigir prestígio ou sustento oneroso, optando por um trato afetuoso comparado ao desvelo de uma mãe que acaricia os próprios filhos; trabalho incansável de noite e de dia exercendo ofício manual para não ser pesado a ninguém enquanto anunciava o Evangelho; exortação e encorajamento individual como pai aos seus filhos para andarem de modo digno de Deus; gratidão pelo acolhimento da mensagem não como palavra humana mas como ela é em verdade, palavra divina atuante nos que creem; denúncia da oposição que busca impedir a salvação das pessoas; e a declaração de que a comunidade constitui a glória, esperança e coroa de alegria dos mestres perante o Senhor.',
    exposition: 'O segundo capítulo oferece o mais comovente retrato pastoral da liderança desinteressada na literatura do primeiro século. Paulo subordina a autoridade institucional à vulnerabilidade do amor sacrificial que conjuga o cuidado maternal com a orientação ética paternal, rejeitando qualquer traço de exploração financeira ou manipulação emocional.',
    life_application: 'Exerça qualquer função de liderança, supervisão ou orientação com sinceridade, respeito e integridade absoluta, sem tirar vantagem indevida de posições de influência. Trate os colegas e familiares com afeto genuíno, orientando pelo exemplo vivo e incentivando o crescimento moral de todos.'
  },
  {
    book: '1 Tessalonicenses',
    chapter: 3,
    section_order: 1,
    section_title: 'O Envio de Timóteo e a Alegria Pela Firmeza Comunitária',
    verse_range: '1-13',
    biblical_text: 'Decisão apostólica de permanecer solitário em Atenas para enviar Timóteo, cooperador no Evangelho, com a incumbência de fortalecer e exortar os crentes para que ninguém fraquejasse em meio às tribulações preditas; relato da ansiedade pastoral superada com o regresso de Timóteo trazendo notícias encorajadoras acerca da fé inabalável, do amor constante e da saudade recíproca nutrida pela igreja; renovação do fôlego de vida dos apóstolos diante da constância dos irmãos; profusão de ações de graças a Deus e orações fervorosas de noite e de dia para poderem rever-se e suprir eventuais lacunas da fé; e a prece solene para que o Senhor faça crescer e transbordar o amor mútuo e para com todos os homens, confirmando os corações inculpáveis em santidade diante de Deus Pai na vinda do Senhor Jesus com todos os Seus santos.',
    exposition: '1 Tessalonicenses 3 destaca o vínculo indissolúvel entre a saúde espiritual dos discípulos e o contentamento do pastor. O envio estratégico de colaboradores e a celebração das boas notícias confirmam que as pressões e crises externas não precisam fragmentar a comunhão, servindo antes para consolidar a resiliência e amadurecer a capacidade de amar indistintamente.',
    life_application: 'Preocupe-se ativamente com o bem-estar e as lutas das pessoas queridas, oferecendo suporte nos períodos de fragilidade. Busque fortalecer relacionamentos saudáveis baseados na confiança recíproca, sabendo que a maturidade pessoal se reflete na capacidade de alegrar-se genuinamente com as vitórias e a solidez moral do outro.'
  },
  {
    book: '1 Tessalonicenses',
    chapter: 4,
    section_order: 1,
    section_title: 'A Santificação na Vida Diária e a Esperança da Ressurreição na Vinda do Senhor',
    verse_range: '1-18',
    biblical_text: 'Exortação ao progresso constante no modo de viver agradável a Deus; afirmação categórica de que a vontade de Deus é a santificação do ser humano, prescrevendo o afastamento de qualquer imoralidade e a posse do próprio corpo com honra e retidão e não no descontrole de paixões desenfreadas; mandamento de não ludibriar nem defraudar o próximo nesse campo pois o Senhor é vingador de tais transgressões, tendo-nos chamado não para impureza mas para a santificação; conselho prático sobre o amor fraterno ensinado pelo próprio Deus, instando a buscar uma vida tranquila, cuidar dos próprios negócios e trabalhar com as próprias mãos para manter um testemunho digno perante os de fora sem passar necessidade; instrução esclarecedora a respeito dos falecidos para que os irmãos não se entristeçam como os demais que não possuem esperança; certeza da ressurreição alicerçada na morte e ressurreição de Jesus, ensinando que os vivos na vinda do Senhor não precederão os que dormiram; e a revelação consoladora de que o Senhor descerá dos céus com brado de autoridade, voz de arcanjo e trombeta de Deus, ressuscitando primeiro os mortos em Cristo e arrebatando conjuntamente os vivos para o encontro com o Senhor nos ares, permanecendo para sempre com Ele, encerrando com o preceito: consolai-vos uns aos outros com estas palavras.',
    exposition: 'O quarto capítulo estabelece a continuidade indissociável entre a integridade corporal no cotidiano e a consumação escatológica final. Paulo reage ao permissivismo da cultura helênica exigindo respeito inegociável à dignidade do próximo na esfera sexual e financeira; no âmbito da escatologia, dissipa o luto paralisante ao proclamar a vitória da ressurreição física garantida pela páscoa messiânica.',
    life_application: 'Cultive a disciplina pessoal e a pureza de intenções nos seus relacionamentos, tratando cada indivíduo com profundo respeito e sem explorar a fragilidade alheia. Encare a finitude e as perdas com esperança serena, trabalhando honestamente para suprir as suas necessidades e vivendo de forma equilibrada.'
  },
  {
    book: '1 Tessalonicenses',
    chapter: 5,
    section_order: 1,
    section_title: 'A Vigilância dos Filhos da Luz e as Normas de Convivência Comunitária',
    verse_range: '1-28',
    biblical_text: 'Ensino sobre as épocas e momentos estabelecendo que o Dia do Senhor virá de modo inesperado como ladrão na noite enquanto muitos proclamam paz e segurança ilusórias; exortação a não adormecer como os demais mas a vigiar com sobriedade, pois todos vós sois filhos da luz e do dia e não das trevas ou da noite; armamento moral com a couraça da fé e do amor e com o capacete da esperança da salvação, visto que Deus nos destinou para a aquisição da salvação mediante Cristo Jesus que morreu por nós para que vivamos juntos com Ele; preceito de consolo e edificação mútua; dever de reconhecer e estimar os líderes que trabalham no serviço e instrução no Senhor, vivendo em paz; instruções práticas: admoestar os desordeiros, consolar os desanimados, amparar os fracos e ser paciente para com todos; não retribuir o mal com o mal, mas buscar sempre o bem mútuo e de todos; alegria perene, oração sem cessar e ações de graças em qualquer circunstância pois esta é a vontade de Deus em Cristo Jesus; mandamento de não apagar o Espírito, não desprezar as profecias, examinar tudo criteriosamente retendo o que é bom e abstendo-se de toda aparência do mal; preceito de bênção implorando ao próprio Deus da paz que santifique o vosso ser integralmente — espírito, alma e corpo — conservando-os irrepreensíveis na vinda de Cristo na certeza da fidelidade dAquele que chama; e o encerramento com súplica de oração, ósculo santo, ordem solene para leitura pública da epístola e a graça de nosso Senhor Jesus Cristo.',
    exposition: '1 Tessalonicenses 5 conclui a epístola combinando a tensão escatológica com a pedagogia ética comunitária. A sobriedade dos filhos da luz contesta o triunfalismo alienante, convertendo a expectativa da parusia em responsabilidade vigilante; as normas de convivência exigem o acolhimento paciente dos vulneráveis e o discernimento crítico dos dons, sintetizando a espiritualidade cristã na oração ininterrupta, na gratidão persistente e na preservação da santidade integral do ser humano.',
    life_application: 'Mantenha a lucidez mental e o discernimento crítico perante o ritmo acelerado da vida moderna, sem se deixar entorpecer por ilusões passageiras. Desenvolva o hábito da gratidão diária, mantenha uma postura compassiva com quem está frágil e examine tudo com equilíbrio, retendo apenas o que contribui para o bem e a paz.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '1 tessalonicenses' OR book = '1 Tessalonicenses') AND chapter = ?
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
    console.log(`✓ 1 Tessalonicenses ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 5 de 1 Tessalonicenses...');
seed();
console.log('Primeira Epístola aos Tessalonicenses selada integralmente com sucesso!');
