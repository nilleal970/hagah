import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '3 João',
    chapter: 1,
    section_order: 1,
    section_title: 'A Hospitalidade aos Cooperadores da Verdade: O Exemplo de Gaio contra o Autoritarismo de Diótrefes',
    verse_range: '1-14',
    biblical_text: 'Abertura afetuosa do presbítero ao amado Gaio a quem ama na verdade; súplica pastoral para que prospere em tudo e tenha plena saúde assim como prospera a sua alma; testemunho de grande júbilo perante os relatos dos irmãos que atestaram a fidelidade de Gaio e seu contínuo andar na verdade, declarando o presbítero não ter maior alegria do que ouvir que seus filhos andam na verdade; louvor à conduta fiel demonstrada no cuidado dispensado aos irmãos mesmo sendo forasteiros, os quais testemunharam publicamente sobre o seu amor perante a igreja; encorajamento a encaminhá-los em sua jornada de modo digno de Deus porquanto partiram por amor do Nome sem aceitar auxílio material dos pagãos, sendo nosso dever acolher tais indivíduos para nos tornarmos cooperadores da verdade; denúncia firme contra Diótrefes que ambiciona a primazia na comunidade recusando a autoridade apostólica; promessa de confrontar suas ações e acusações maliciosas proferidas com palavras injustas, o qual não se contentando com isso recusa receber os irmãos e proíbe e expulsa da igreja os que desejam acolhê-los; imperativo ético a Gaio: amado, não imites o que é mau mas o que é bom, porquanto quem pratica o bem procede de Deus e quem pratica o mal não viu a Deus; testemunho excelente prestado a favor de Demétrio por todos, pela própria verdade e pelos apóstolos cujo testemunho é sabidamente verdadeiro; e a despedida manifestando o desejo de não escrever com tinta e pena antes esperando ver-se em breve para conversar face a face: Paz seja contigo; os amigos te saúdam; saúda os amigos nominalmente.',
    exposition: 'A Terceira Epístola de João expõe as tensões de autoridade e a ética da hospitalidade missionária nas comunidades do final do primeiro século. O autor contrapõe a liberalidade generosa de Gaio — que transforma recursos materiais em cooperação ativa com o avanço da verdade — à patologia autocrática de Diótrefes, cuja ambição narcisista por controle institucional sabota a comunhão fraterna; o bom testemunho de Demétrio e o apelo ao diálogo direto reafirmam que a liderança cristã autêntica se valida pela prática concreta da bondade e pelo acolhimento desinteressado.',
    life_application: 'Exerça generosidade e cooperação sincera com projetos e pessoas dedicadas ao bem comum e à verdade, sem exigir compensações ou protagonismo. Rejeite qualquer postura de autoritarismo, censura mesquinha ou ciúme institucional em seus ambientes profissionais e de convivência, lembrando-se de que a maturidade moral e o respeito se constroem acolhendo e apoiando o trabalho dos outros.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '3 joão' OR book = '3 João') AND chapter = ?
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
    console.log(`✓ 3 João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção do capítulo único de 3 João...');
seed();
console.log('Terceira Epístola de João selada integralmente com sucesso!');
