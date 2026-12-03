import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '2 João',
    chapter: 1,
    section_order: 1,
    section_title: 'O Andar na Verdade e no Amor: O Alerta contra os Enganadores e a Integridade Doutrinária',
    verse_range: '1-13',
    biblical_text: 'Abertura apostólica do presbítero à senhora eleita e a seus filhos a quem ama na verdade, não somente ele mas todos os que conhecem a verdade, por causa da verdade que permanece em nós e estará conosco para sempre com graça, misericórdia e paz da parte de Deus Pai e de Jesus Cristo o Filho do Pai em verdade e amor; manifestação de profunda alegria ao encontrar alguns de seus filhos andando na verdade conforme o mandamento recebido do Pai; súplica não como quem escreve mandamento novo mas aquele mantido desde o princípio: que nos amemos uns aos outros; definição do amor como o andar segundo os mandamentos divinos, sendo este o mandamento para nele andardes; advertência urgente ante a profusão de enganadores que saíram pelo mundo não confessando a vinda corpórea de Jesus Cristo em carne, caracterizando tal indivíduo como o sedutor e o anticristo; imperativo de vigilância: olhai por vós mesmos para não perderdes o fruto do trabalho realizado antes recebais plena recompensa; princípio da fidelidade doutrinária estabelecendo que todo aquele que se desvia e não permanece na doutrina de Cristo não tem a Deus, enquanto quem permanece na doutrina tem tanto o Pai quanto o Filho; instrução de disciplina: se alguém for ter convosco e não trouxer esta doutrina não o recebais em casa nem lhe deis saudações porquanto quem lhe dá boas-vindas torna-se cúmplice de suas obras más; e o encerramento manifestando o anseio de não usar papel e tinta antes ir pessoalmente dialogar face a face para que a alegria seja completa, com saudações dos filhos da irmã eleita.',
    exposition: 'A Segunda Epístola de João estabelece a simbiose indissociável entre a integridade da verdade histórica e a práxis do amor fraterno. O apóstolo delimita a hospitalidade comunitária impedindo que a caridade se torne cumplicidade ingênua com propagadores de ideologias que desumanizam a encarnação de Cristo; a recusa de acolher mestres itinerantes heréticos resguarda a pureza da fé apostólica, subordinando a comunicação escrita ao calor da comunhão interpessoal direta.',
    life_application: 'Equilibre sempre o acolhimento e a bondade com a vigilância e a defesa intransigente de princípios morais éticos e verdadeiros. Seja prudente ao apoiar iniciativas ou indivíduos cujas intenções ou ensinamentos desvirtuam a justiça e a dignidade humana, cultivando relacionamentos transparentes, sinceros e fundamentados no respeito mútuo.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '2 joão' OR book = '2 João') AND chapter = ?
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
    console.log(`✓ 2 João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção do capítulo único de 2 João...');
seed();
console.log('Segunda Epístola de João selada integralmente com sucesso!');
