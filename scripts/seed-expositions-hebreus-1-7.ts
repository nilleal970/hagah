import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Hebreus',
    chapter: 1,
    section_order: 1,
    section_title: 'A Revelação Definitiva pelo Filho e Sua Supremacia sobre os Anjos',
    verse_range: '1-14',
    biblical_text: 'Apresentação da revelação progressiva no passado por meio dos profetas em muitas ocasiões e de diversos modos, culminando na manifestação definitiva pelo Filho nos últimos dias; Sua designação como herdeiro de tudo e criador do universo; a declaração de Sua natureza como resplendor da glória divina e expressão exata do Seu ser, sustentando tudo pela palavra do Seu poder; e a comparação com as ordens angelicais, demonstrando Sua soberania eterna e entronização à direita da Majestade.',
    exposition: 'Hebreus 1 estabelece o alicerce cristológico do livro, afirmando que a revelação histórica alcançou seu ápice na encarnação do Filho. A carta ressalta que seres celestiais e mensageiros cósmicos atuam como ministros e servos subordinados, enquanto o Filho exerce soberania ontológica e domínio perpétuo sobre a ordem criada.',
    life_application: 'Reconheça a autoridade suprema dos ensinamentos e do caráter de Cristo acima de quaisquer teorias, modismos ou tradições humanas. Fundamente sua esperança em princípios eternos e duradouros, sabendo que a sabedoria divina permanece inabalável diante das incertezas e transformações do mundo.'
  },
  {
    book: 'Hebreus',
    chapter: 2,
    section_order: 1,
    section_title: 'O Alerta contra a Negligência e a Humanidade Solidária do Salvador',
    verse_range: '1-18',
    biblical_text: 'Alerta solene para atentar com firmeza à mensagem recebida para não se desviar do caminho; argumento sobre a responsabilidade perante uma salvação tão expressiva inaugurada pelo Senhor; o mistério de Sua humilhação temporária abaixo dos anjos para provar a morte em favor de todos; a adequação de Seu sofrimento para conduzir muitos filhos à glória; e Sua identificação plena com a família humana em carne e sangue para anular o poder da morte e libertar os oprimidos, tornando-se Sumo Sacerdote misericordioso e fiel.',
    exposition: 'O segundo capítulo articula a necessidade da encarnação real e do sofrimento voluntário de Jesus para o cumprimento da redenção. Ele assume integralmente a fragilidade humana e experimenta a dor e a tentação para atuar com empatia perfeita como intercessor e libertador de todos os que enfrentam aflições.',
    life_application: 'Mantenha vigilância diária sobre os seus princípios éticos e espirituais, evitando o desleixo gradual que corrói convicções e bons costumes. Diante do sofrimento pessoal ou de limitações físicas, encontre amparo na certeza de que a dor humana é plenamente compreendida e acolhida por Deus com misericórdia e socorro oportuno.'
  },
  {
    book: 'Hebreus',
    chapter: 3,
    section_order: 1,
    section_title: 'A Superioridade sobre Moisés e o Alerta contra o Coração Endurecido',
    verse_range: '1-19',
    biblical_text: 'Convite à reflexão sobre o Apóstolo e Sumo Sacerdote da fé professada, comparando Sua fidelidade à de Moisés; distinção entre Moisés como servo na casa e o Filho como soberano sobre a Sua própria casa; recordação advertida do episódio de rebelião no deserto registrado no Salmo; apelo para não endurecer o coração perante a voz divina; dever de encorajar-se mutuamente dia após dia enquanto se chama hoje para que ninguém seja enganado pelo pecado; e a lembrança de que a falta de perseverança impediu aquela geração de entrar no descanso.',
    exposition: 'Hebreus 3 contrasta o modelo profético da antiga aliança com a dignidade filial de Cristo. O texto convoca a comunidade a preservar a confiança e a perseverança coletiva, identificando o perigo da incredulidade e do endurecimento moral gradual, que podem afastar o ser humano dos propósitos de renovação e comunhão com Deus.',
    life_application: 'Pratique a autocrítica com honestidade e proteja sua sensibilidade interior para não normalizar atitudes egoístas, rancorosas ou arrogantes. Incentive seus companheiros de jornada com palavras de ânimo e acolhimento, ajudando a manter vivos o compromisso ético e a esperança em tempos desafiadores.'
  },
  {
    book: 'Hebreus',
    chapter: 4,
    section_order: 1,
    section_title: 'A Promessa do Descanso, o Exame da Palavra e o Acesso Confiante ao Trono',
    verse_range: '1-16',
    biblical_text: 'Advertência quanto à validade da promessa do descanso de Deus, acessível mediante a fé ativa; esclarecimento de que o repouso definitivo não foi concedido plenamente por Josué mas permanece reservado ao povo de Deus; exortação para esforçar-se por entrar nesse descanso; declaração sobre o poder perscrutador da palavra de Deus, descrita como viva, eficaz e mais cortante que espada de dois gumes, alcançando pensamentos e intenções mais íntimas; constatação de que criatura alguma fica oculta perante o Criador; e o convite à firmeza na confissão de fé, aproximando-se com confiança do trono da graça pelo Sumo Sacerdote que se compadece de nossas fraquezas.',
    exposition: 'O quarto capítulo une a teologia do descanso bíblico à ação vivificadora da mensagem divina na consciência humana. O repouso do crente é descanso da ansiedade das obras legalistas para habitar a suficiência da graça; a Palavra atua como bisturi moral que ilumina motivações encobertas, abrindo caminho para um relacionamento de genuína transparência diante de um Mediador profundamente compreensivo.',
    life_application: 'Aprenda a descansar interiormente das cobranças excessivas e da ansiedade por validação exterior, entregando suas preocupações com serenidade e confiança. Deixe que a verdade examine com clareza as intenções do seu coração, aproximando-se da vida com coragem, humildade e a certeza de encontrar amparo e graça em momentos de fraqueza.'
  },
  {
    book: 'Hebreus',
    chapter: 5,
    section_order: 1,
    section_title: 'O Sumo Sacerdócio Compassivo e a Chamada à Maturidade Espiritual',
    verse_range: '1-14',
    biblical_text: 'Definição do papel do sumo sacerdote terreno constituído em favor dos homens para oferecer dádivas e sacrifícios, capaz de compadecer-se dos ignorantes por estar ele próprio cercado de fraquezas; a exigência de vocação divina para tal honra a exemplo de Arão; aplicação a Cristo, que não assumiu para Si mesmo a glória mas foi designado segundo a ordem de Melquisedeque; relato de Suas orações e súplicas fervorosas na carne, aprendendo a obediência por aquilo que sofreu e tornando-se fonte de eterna salvação; e a repreensão à lentidão e imaturidade da comunidade, que ainda necessita de leite materno em vez de alimento sólido próprio dos adultos exercitados no discernimento do bem e do mal.',
    exposition: 'Hebreus 5 introduz as credenciais do sacerdócio de Cristo, marcado pela solidariedade nos padecimentos e pela escolha divina superior à linhagem levítica. A carta censura o infantilismo intelectual e a inércia moral da comunidade, advertindo que o amadurecimento autêntico exige disciplina reflexiva e discernimento refinado pela prática constante da justiça.',
    life_application: 'Desenvolva a capacidade de lidar com as fraquezas dos outros com empatia e paciência, lembrando-se de suas próprias limitações e falhas cotidianas. Busque o crescimento e a maturidade pessoal contínua, deixando para trás atitudes pueris e treinando sua mente para distinguir com clareza o que é construtivo do que é prejudicial.'
  },
  {
    book: 'Hebreus',
    chapter: 6,
    section_order: 1,
    section_title: 'A Exortação ao Avanço, a Advertência da Queda e a Imutabilidade da Esperança',
    verse_range: '1-20',
    biblical_text: 'Apelo para avançar além dos rudimentos básicos em direção à plena maturidade; severa advertência sobre o perigo e a dificuldade de restaurar ao arrependimento aqueles que, tendo experimentado as bênçãos celestiais e a comunhão do Espírito, recaem deliberadamente na rejeição; metáfora do solo que absorve a chuva produzindo vegetação útil para bênção ou espinhos para reprovação; expressão de confiança pastoral de que a comunidade preservará atitudes melhores; certeza de que a justiça de Deus não esquece o esforço e o amor dedicados aos semelhantes; incentivo a manter a mesma dedicação até o fim; e a celebração da imutabilidade do propósito divino confirmado por promessa e juramento, servindo como âncora firme e inabalável da alma que penetra no santuário celestial.',
    exposition: 'O sexto capítulo desafia a complacência e o comodismo com um dos alertas pastorais mais contundentes do Novo Testamento. O texto expõe o risco de abandono definitivo da fé esclarecida, mas equilibra a admoestação com o consolo da fidelidade incondicional de Deus, cuja promessa e juramento funcionam como âncora cósmica de esperança para o ser humano ancorado no santuário celestial.',
    life_application: 'Não se acomode com o que já aprendeu ou realizou, mantendo sempre o entusiasmo por progredir e aperfeiçoar suas atitudes e conhecimentos. Persevere em ações de solidariedade e amor ao próximo, apoiando-se na certeza de que a integridade e a esperança sólida servem como porto seguro mesmo em meio às maiores tempestades da vida.'
  },
  {
    book: 'Hebreus',
    chapter: 7,
    section_order: 1,
    section_title: 'O Enigmático Melquisedeque e a Superioridade do Sacerdócio Perpétuo',
    verse_range: '1-28',
    biblical_text: 'Histórico de Melquisedeque, rei de Salém e sacerdote do Deus Altíssimo, a quem Abraão entregou o dízimo dos despojos, interpretando seu nome como rei de justiça e de paz, sem genealogia levítica nem termo de dias; demonstração de sua grandeza sobre Abraão e sobre os levitas que ainda estavam nos lombos do patriarca; constatação da imperfeição do sacerdócio levítico que exigiu o surgimento de outro sacerdote de uma tribo diferente, a de Judá; estabelecimento do novo sacerdócio não segundo prescrições carnais temporárias mas pelo poder de uma vida indestrutível; garantia de uma aliança superior selada com juramento divino; e a constatação da perfeição do Sumo Sacerdote eterno, santo, inculpável, separado dos pecadores e exaltado acima dos céus, que não necessita oferecer sacrifícios diários pois o fez de uma vez para sempre ao oferecer-se a Si mesmo.',
    exposition: 'Hebreus 7 desvela o núcleo da tipologia sacerdotal, demonstrando como o ministério perpétuo de Cristo transcende e aperfeiçoa as instituições provisórias da lei mosaica. O poder de Sua vida indestrutível institui uma ordem irrevogável que assegura intercessão contínua e acesso direto a Deus, superando as limitações da mortalidade dos antigos sacerdotes e outorgando reconciliação definitiva.',
    life_application: 'Coloque sua segurança em valores e relacionamentos duradouros que não dependem de formalismos frágeis ou posições temporais passageiras. Viva com a tranquilidade de saber que você tem ao seu lado um amparo constante, justo e leal, capaz de sustentar seus passos e inspirar uma vida digna, reconciliada e plena de paz.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'hebreus' OR book = 'Hebreus') AND chapter = ?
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
    console.log(`✓ Hebreus ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 7 de Hebreus...');
seed();
console.log('Capítulos 1 a 7 de Hebreus concluídos com sucesso!');
