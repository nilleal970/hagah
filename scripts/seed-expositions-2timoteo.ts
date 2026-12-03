import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '2 Timóteo',
    chapter: 1,
    section_order: 1,
    section_title: 'O Espírito de Poder, a Fidelidade ao Evangelho e a Coragem nas Prisões',
    verse_range: '1-18',
    biblical_text: 'Saudação afetuosa de Paulo, apóstolo de Cristo Jesus pela vontade de Deus segundo a promessa da vida em Cristo Jesus, ao amado filho Timóteo com votos de graça, misericórdia e paz; gratidão a Deus a quem serve com consciência pura como seus antepassados ao lembrar-se incessantemente de Timóteo em orações noite e dia, recordando as lágrimas do discípulo com anseio de reencontrá-lo para plenitude de alegria; evocação da fé sincera que habitou primeiro em sua avó Lóide e em sua mãe Eunice e agora habita nele; exortação para reavivar o dom de Deus concedido pela imposição de mãos apostólicas, lembrando que Deus não nos deu espírito de covardia mas de poder, amor e equilíbrio mental; ordem para não se envergonhar do testemunho do Senhor nem de Paulo prisioneiro, antes participando dos sofrimentos pelo Evangelho segundo o poder divino; proclamação da salvação e do chamado santo fundados no propósito soberano e na graça concedida em Cristo Jesus antes dos tempos eternos e manifestada agora com a destruição da morte e o triunfo da imortalidade; declaração da comissão de Paulo como pregador e mestre sustentando a certeza inabalável: sei em quem tenho crido e estou convencido de que Ele é poderoso para guardar o meu depósito até àquele dia; dever de reter o padrão das sãs palavras com fé e amor guardando o bom tesouro por meio do Espírito Santo; lamento pelo abandono de todos na província da Ásia incluindo Figelo e Hermógenes; e a bênção de misericórdia sobre a casa de Onesíforo que frequentemente confortou o apóstolo sem se envergonhar de suas algemas em Roma.',
    exposition: '2 Timóteo 1 articula o testamento espiritual de Paulo em meio à solidão do cárcere mamertino. O apóstolo combate o desânimo e a intimidação pastoral fundamentando a perseverança do discípulo na herança familiar da fé e na ação dinâmica do Espírito Santo, que substitui o medo paralisante pelo vigor sereno da retidão moral; a confissão epistêmica de confiança irrestrita na fidelidade de Cristo transforma a humilhação das correntes imperiais em vitória ontológica sobre a própria morte.',
    life_application: 'Não permita que o medo da opinião alheia, a insegurança ou as pressões sociais façam você recuar diante dos seus valores e compromissos éticos. Resgate as boas influências recebidas na sua formação e aja com equilíbrio, empatia e coragem serena, mantendo-se leal às pessoas que passam por momentos de vulnerabilidade ou perseguição injusta.'
  },
  {
    book: '2 Timóteo',
    chapter: 2,
    section_order: 1,
    section_title: 'As Disciplinas do Soldado, do Atleta e do Lavrador: A Firmeza do Fundamento de Deus',
    verse_range: '1-26',
    biblical_text: 'Imperativo exortando Timóteo a fortificar-se na graça de Cristo Jesus e a transmitir o ensino recebido perante muitas testemunhas a homens fiéis e capacitados para instruir a outros; convocação para suportar aflições como bom soldado de Cristo, lembrando que nenhum militar em serviço se embaraça com negócios civis para agradar àquele que o alistou; metáfora do atleta que não é coroado se não competir segundo as regras; princípio do lavrador que trabalha com fadiga devendo ser o primeiro a participar dos frutos; apelo à reflexão consciente na certeza de que o Senhor concederá inteligência em tudo; centralidade da ressurreição de Jesus Cristo descendente de Davi pela qual Paulo sofre a ponto de ser algemado como malfeitor, ressaltando que a palavra de Deus não está algemada; disposição em tudo suportar pelos eleitos para que obtenham a salvação eterna; enunciação do poema confessional da fidelidade: se morremos com Ele com Ele viveremos, se perseveramos com Ele reinaremos, se O negamos Ele nos negará, se somos infiéis Ele permanece fiel pois não pode negar a Si mesmo; ordem para lembrar estas verdades conjurando a evitar disputas de palavras que subvertem os ouvintes; determinação para apresentar-se a Deus aprovado como obreiro que não tem de que se envergonhar manejando com precisão a palavra da verdade; banimento de falatórios profanos que geram impiedade como o ensino de Himeneu e Fileto que asseveram que a ressurreição já se operou subvertendo a fé de alguns; certeza de que o sólido fundamento de Deus permanece inabalável selado com duas inscrições: o Senhor conhece os que Lhe pertencem e afaste-se da injustiça todo aquele que professa o nome do Senhor; analogia dos utensílios de ouro, prata, madeira e barro numa grande casa onde quem se purificar dos erros será vaso nobre e consagrado útil ao Soberano preparado para toda boa obra; mandamento solene: foge das paixões da juventude e segue a justiça, a fé, o amor e a paz com os que invocam o Senhor com coração puro; repúdio a questões tolas que geram brigas, prescrevendo que ao servo do Senhor não convém contender antes ser amável com todos, apto para ensinar e paciente na ofensa, instruindo com mansidão os opositores na esperança de que Deus lhes conceda arrependimento para o conhecimento pleno da verdade livrando-os do laço do diabo.',
    exposition: 'O segundo capítulo traça o manual clássico de resiliência e integridade formativa do obreiro cristão através de quatro parábolas vocacionais interligadas. Paulo exige concentração militar contra o ativismo dispersivo, obediência atlética aos padrões éticos inegociáveis e paciência agrícola no cultivo humano; o fundamento inabalável da soberania divina preserva a verdade histórica contra heresias espiritualizantes descompromissadas com a corporeidade, subordinando a liderança pastoral à mansidão pedagógica que busca restaurar o errante sem recorrer à violência verbal.',
    life_application: 'Mantenha foco e determinação nas suas metas nobres sem se distrair com disputas banais, futilidades ou intrigas que consomem tempo e energia. Busque ser um instrumento útil e digno nos ambientes onde você atua, fugindo de impulsos imaturos e tratando com amabilidade e paciência até mesmo aqueles que discordam de você.'
  },
  {
    book: '2 Timóteo',
    chapter: 3,
    section_order: 1,
    section_title: 'Os Desafios Éticos dos Últimos Dias e a Autoridade Inspirada das Escrituras',
    verse_range: '1-17',
    biblical_text: 'Advertência lúcida revelando que nos últimos dias sobrevirão tempos difíceis e perigosos caracterizados por homens amantes de si mesmos, apegados ao dinheiro, presunçosos, arrogantes, blasfemos, desobedientes aos pais, ingratos, ímpios, insensíveis ao afeto natural, irreconciliáveis, caluniadores, sem domínio próprio, cruéis, inimigos do bem, traidores, impetuosos, enfatuados de orgulho e amantes dos prazeres mais do que amantes de Deus; denúncia daqueles que mantêm forma externa de religiosidade mas negam o seu poder prático, ordenando afastar-se de tais indivíduos; desmascaramento dos que se introduzem furtivamente nas casas cativando pessoas frágeis sobrecarregadas de culpas que aprendem sempre sem nunca conseguir chegar ao conhecimento da verdade; comparação desses opositores com Janes e Jambres que resistiram a Moisés homens de mente corrompida e fé reprovada cuja insensatez ficará evidente a todos; contraste com a fidelidade de Timóteo que acompanhou de perto o ensino, conduta, propósitos, fé, longanimidade, amor e perseverança de Paulo juntamente com as perseguições sofridas em Antioquia, Icônio e Listra das quais o Senhor o livrou; constatação realista de que todos os que desejam viver piamente em Cristo Jesus serão perseguidos enquanto homens perversos e impostores irão de mal a pior enganando e sendo enganados; imperativo para permanecer firmado no que aprendeu e de que foi inteiramente convencido conhecendo de quem o aprendeu e lembrando que desde a infância conhece as Sagradas Letras capazes de torná-lo sábio para a salvação pela fé em Cristo Jesus; e a consagração do axioma sobre o texto sagrado: toda a Escritura é inspirada por Deus e útil para o ensino, para a repreensão, para a correção e para a educação na justiça, a fim de que o homem de Deus seja plenamente capacitado e perfeitamente habilitado para toda boa obra.',
    exposition: '2 Timóteo 3 desmascara a patologia moral do egoísmo narcisista que degrada o tecido social quando a aparência religiosa é esvaziada de substância ética. Paulo rejeita o otimismo ingênuo ao predizer conflitos axiológicos severos contra manipuladores sem escrúpulos; em contrapartida, estabelece a autoridade das Escrituras (theopneustos) como bússola epistemológica e formadora definitiva da consciência, cuja utilidade prática visa não o mero debate teológico, mas a capacitação holística do ser humano para a prática eficaz do bem.',
    life_application: 'Proteja o seu discernimento contra discursos pomposos de pessoas que exibem fachadas de virtude mas agem com arrogância, frieza e desprezo pelo próximo. Alicerce suas convicções nos princípios sólidos da sabedoria comprovada pelo tempo, permitindo que o estudo reflexivo e a busca pela verdade instruam o seu caráter para agir com retidão em todas as circunstâncias.'
  },
  {
    book: '2 Timóteo',
    chapter: 4,
    section_order: 1,
    section_title: 'O Encargo Pastoral Supremo, o Combate Concluído e a Coroa da Justiça',
    verse_range: '1-22',
    biblical_text: 'Conjuração solene perante Deus e perante Cristo Jesus que há de julgar os vivos e os mortos na Sua manifestação e no Seu Reino: prega a palavra, insiste a tempo e fora de tempo, repreende, corrige e exorta com toda paciência e competência pedagógica; profecia antevendo o tempo em que as pessoas não suportarão a sã doutrina mas cercar-se-ão de mestres segundo suas próprias paixões sentindo coceira nos ouvidos recusando a verdade para acolher mitos fantasiosos; imperativo pessoal: tu porém sê sóbrio em tudo, suporta as aflições, faz o trabalho de um evangelista e cumpre plenamente o teu ministério; testemunho triunfal do fim da jornada declarando que o apóstolo já está sendo derramado como libação sacrificial e o momento de sua partida chegou; celebração do tríplice balanço existencial imorredouro: combati o bom combate, completei a corrida e guardei a fé; certeza da coroa da justiça guardada pelo Senhor, justo Juiz, que a concederá naquele dia não somente a ele mas a todos os que amaram a Sua manifestação; pedido urgente para que Timóteo venha ter com ele depressa devido ao abandono de Demas que amou o presente século partindo para Tessalônica, Crescente para a Galácia e Tito para a Dalmácia restando apenas Lucas a seu lado; recomendação de trazer Marcos por ser útil para o ministério e notícia do envio de Tíquico a Éfeso; solicitação prática para trazer a capa deixada em Trôade na casa de Carpo com os livros e especialmente os pergaminhos; advertência contra Alexandre o latoeiro que causou muitos males ao qual o Senhor retribuirá segundo suas obras; relato da primeira defesa judicial onde ninguém compareceu a seu favor antes todos o abandonaram suplicando que não lhes seja imputado; proclamação de que o Senhor esteve a seu lado fortalecendo-o para que a pregação fosse plenamente cumprida sendo liberto da boca do leão; confiança firme de que o Senhor o livrará de toda obra maligna e o conduzirá seguro ao Seu Reino celestial a Quem seja a glória pelos séculos dos séculos Amém; saudações finais a Priscila, Áquila e à família de Onesíforo com notícias de Erasto em Corinto e Trófimo enfermo em Mileto; apelo para vir antes do inverno; saudações de Êubulo, Pudente, Lino, Cláudia e todos os irmãos; e a bênção de encerramento: O Senhor seja com o teu espírito. A graça seja convosco.',
    exposition: 'O encerramento de 2 Timóteo constitui o cântico de despedida do apóstolo dos gentios encarando a execução iminente com dignidade inabalável. Paulo transfere o bastão do ministério apostólico a Timóteo exigindo fidelidade inflexível perante a decadência moral da sociedade de consumo de discursos amenos; as metáforas da corrida completada e do combate vencido desprovidas de amargura pelo abandono humano sublimam o martírio terreno na expectativa serena da coroa da justiça concedida pelo soberano Juiz cósmico.',
    life_application: 'Viva cada dia com dedicação integral às suas tarefas e propósitos éticos, trabalhando com afinco para que, ao final de qualquer ciclo ou projeto, você tenha a serenidade de ter dado o seu melhor com retidão e consciência limpa. Não guarde rancor daqueles que falharam com você nos momentos difíceis, mantendo a paz interior e confiando na recompensa duradoura do bem praticado.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '2 timóteo' OR book = '2 Timóteo') AND chapter = ?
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
    console.log(`✓ 2 Timóteo ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 4 de 2 Timóteo...');
seed();
console.log('Segunda Epístola a Timóteo selada integralmente com sucesso!');
