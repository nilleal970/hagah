import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Judas',
    chapter: 1,
    section_order: 1,
    section_title: 'O Combate pela Fé Primitiva, o Desmascaramento dos Ímpios e a Doxologia da Segurança Eterna',
    verse_range: '1-25',
    biblical_text: 'Abertura de Judas, servo de Jesus Cristo e irmão de Tiago, aos chamados, amados em Deus Pai e guardados por Jesus Cristo com votos de misericórdia, paz e amor multiplicados; justificativa da urgência da escrita que, visando tratar da salvação comum, viu-se impelido a exortar a comunidade a batalhar diligentemente pela fé entregue de uma vez para sempre aos santos; denúncia da infiltração furtiva de certos indivíduos ímpios predestinados a este juízo que transformam a graça de nosso Deus em libertinagem dissoluta negando nosso único Soberano e Senhor Jesus Cristo; advertência através de três memórias históricas: a destruição no deserto daqueles que outrora foram libertos do Egito mas não creram; a retenção em prisões eternas sob trevas até ao grande dia do juízo dos anjos que não guardaram a sua dignidade original abandonando a sua morada; e a condenação de Sodoma e Gomorra com as cidades vizinhas sofrendo a pena do fogo eterno por sua imoralidade e perversões contra a natureza; caracterização desses sonhadores que contaminam a carne, rejeitam a autoridade e difamam majestades espirituais, contrastados com a moderação do arcanjo Miguel que disputando o corpo de Moisés com o diabo não ousou proferir juízo infamatório limitando-se a declarar: O Senhor te repreenda; reprovação de que insultam o que não compreendem corrompendo-se como animais irracionais; triplo lamento profético: ai deles porque seguiram o caminho homicida de Caim, precipitaram-se no erro ganancioso de Balaão e pereceram na rebelião perversa de Corá; catálogo de metáforas acusatórias: escolhos ocultos nos banquetes fraternos banqueteando-se sem temor cuidando apenas de si mesmos, nuvens sem água impelidas pelos ventos, árvores de outono sem fruto duas vezes mortas desarraigadas, ondas revoltas do mar espumando as suas próprias torpezas, estrelas errantes para as quais está reservada a negrura das trevas para sempre; citação da profecia antiga de Enoque, sétimo depois de Adão, antevendo a vinda do Senhor com miríades de Seus santos para exercer juízo sobre todos e convencer os ímpios de todas as suas obras de impiedade e palavras duras proferidas por pecadores rebeldes contra Ele; denúncia de murmuradores queixosos andando segundo suas paixões com boca arrogante adulando os outros por interesse mesquinho; apelo aos amados para recordarem as predições dos apóstolos de nosso Senhor Jesus Cristo sobre os escarnecedores dos últimos tempos que causam divisões, homens sensuais destituídos do Espírito; mandamento de edificação espiritual: edificai-vos sobre a vossa santíssima fé, orai no Espírito Santo e guardai-vos no amor de Deus esperando a misericórdia de nosso Senhor Jesus Cristo para a vida eterna; diretrizes pastorais de resgate: tende compaixão dos que hesitam salvando-os e arrebatando-os do fogo, e com outros sede misericordiosos com temor detestando até a veste manchada pela carne; e a imorredoura doxologia de exaltação: Àquele que é poderoso para vos guardar de tropeços e apresentar-vos inculpáveis com grande júbilo diante de Sua glória, ao único Deus nosso Salvador por meio de Jesus Cristo nosso Senhor, pertençam a glória, majestade, poder e autoridade antes de todas as eras, agora e por todos os séculos. Amém.',
    exposition: 'A Epístola de Judas funciona como alerta sentinela do Novo Testamento conclamando a comunidade à preservação combativa do depósito ético e teológico do Evangelho contra o antinomianismo permissivo. O autor recorre a tipologias veterotestamentárias e apócrifas para comprovar a imutabilidade do juízo moral de Deus, desarmando a arrogância dos falsos mestres que mercantilizavam a doutrina e fragmentavam a comunhão eclesial; o tratado culmina na mais sublime doxologia de preservação cristológica, fundamentando a resiliência moral dos fiéis na onipotência salvadora de Deus.',
    life_application: 'Defenda os valores da integridade, da retidão moral e da verdade com firmeza e sobriedade, sem se deixar seduzir por discursos que relativizam o mal ou transformam a liberdade em desculpa para o desregramento. Mantenha-se vigilante na oração, exerça compaixão e acolhimento com quem está fragilizado ou em dúvida, e confie na força pacificadora de Deus para sustentar seus passos com integridade perante os desafios da existência.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'judas' OR book = 'Judas') AND chapter = ?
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
    console.log(`✓ Judas ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção do capítulo único de Judas...');
seed();
console.log('Epístola de Judas selada integralmente com sucesso!');
