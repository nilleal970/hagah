import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Filemom',
    chapter: 1,
    section_order: 1,
    section_title: 'A Reconciliação Fraterna e o Resgate da Dignidade: A Intercessão por Onésimo e o Triunfo do Amor',
    verse_range: '1-25',
    biblical_text: 'Abertura afetuosa de Paulo, prisioneiro de Cristo Jesus, e do irmão Timóteo ao amado cooperador Filemom, à irmã Áfia, a Arquipo nosso companheiro de lutas e à igreja reunida em sua casa, com votos de graça e paz da parte de Deus nosso Pai e do Senhor Jesus Cristo; oração de constante gratidão a Deus ao ouvir sobre a fé no Senhor Jesus e o amor demonstrado a todos os santos, suplicando que a comunhão da fé se torne operosa no pleno conhecimento de todo o bem existente em nós para com Cristo; profunda alegria e refrigério experimentados no coração do apóstolo pelo consolo provocado pelo amor fraterno que acalentou os santos; apelo pastoral que, tendo plena liberdade em Cristo para ordenar o que é devido, prefere interceder motivado exclusivamente pelo amor sendo quem é: Paulo idoso e agora também prisioneiro de Cristo Jesus; súplica paternal em favor de Onésimo gerado na fé entre grilhões, o qual outrora fora inútil mas agora tornou-se altamente proveitoso tanto a Filemom quanto a Paulo; envio de retorno do próprio coração do apóstolo o qual desejava reter junto a si para servir-lhe em lugar de Filemom nas cadeias do Evangelho, recusando porém agir sem o seu consentimento para que a bondade não fosse por imposição mas espontânea; reflexão sobre a providência que permitiu o afastamento temporário para que o recuperasse para sempre, já não como escravo mas muito acima de escravo como irmão amado especialmente caro a Paulo e quanto mais a Filemom tanto na carne quanto no Senhor; proposta formal de comunhão solicitando que se o considera parceiro receba Onésimo como ao próprio apóstolo; compromisso pessoal de próprio punho assumindo o pagamento de qualquer prejuízo ou dívida sem precisar recordar que Filemom deve a si mesmo a própria existência espiritual; súplica de refrigério no Senhor e confiança firme na obediência sabendo que fará ainda mais do que o pedido; pedido de preparação de aposento na esperança de ser restituído pelas orações da igreja; saudações finais de Epafras, Marcos, Aristarco, Demas e Lucas cooperadores; e a bênção canônica: A graça do Senhor Jesus Cristo seja com o vosso espírito.',
    exposition: 'A Epístola a Filemom estabelece o cume da diplomacia pastoral do Novo Testamento, desmantelando as estruturas de opressão social da antiguidade por meio da reconciliação radical em Cristo. Paulo não recorre à autoridade apostólica coercitiva nem à insurreição armada, mas implanta a dinamite espiritual da fraternidade cristã que redefine o escravo fugitivo como irmão caríssimo em paridade ontológica; a assunção vicária das dívidas de Onésimo encarna o evangelho da expiação, compelindo Filemom a acolher o outrora descartável sob o padrão soberano da graça e do perdão restaurador.',
    life_application: 'Trate cada ser humano com dignidade e respeito inegociáveis, sem reduzir ninguém à sua condição econômica, erros passados ou estigmas sociais. Pratique o perdão ativo e a reconciliação sincera em seus relacionamentos, dispondo-se a construir pontes, aliviar ressentimentos e agir com generosidade voluntária que supera a mera obrigação.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'filemom' OR book = 'Filemom') AND chapter = ?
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
    console.log(`✓ Filemom ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção do capítulo único de Filemom...');
seed();
console.log('Epístola a Filemom selada integralmente com sucesso!');
