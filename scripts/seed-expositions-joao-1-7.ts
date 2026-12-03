import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'João',
    chapter: 1,
    section_order: 1,
    section_title: 'O Prólogo Cósmico do Logos e o Testemunho do Precursor: A Luz nas Trevas e o Cordeiro de Deus',
    verse_range: '1-51',
    biblical_text: 'Abertura majestosa com a eternidade do Verbo que estava junto de Deus e era Deus, pelo qual tudo foi criado e no qual reside a vida que ilumina os homens; a luz brilha nas trevas que não a puderam extinguir; envio profético de João Batista como testemunha da Luz para suscitar a fé universal; rejeição pelos Seus próprios compatriotas em contraste com o privilégio outorgado aos que crêem de se tornarem filhos de Deus pelo novo nascimento celestial; encarnação sublime do Verbo habitando entre os humanos em graça e verdade com superioridade à Lei de Moisés; testemunho despojado de João Batista aos sacerdotes declarando-se mera voz que clama no deserto e apontando Jesus como o Cordeiro de Deus que tira o pecado do mundo sobre o qual o Espírito desce e permanece; encaminhamento de discípulos para seguirem Jesus, registrando a aproximação de André e Simão denominado Cefas; chamado a Filipe e o diálogo célebre com Natanael debaixo da figueira, confessando a realeza messiânica e recebendo a promessa da visão do céu aberto com os anjos subindo e descendo sobre o Filho do Homem.',
    exposition: 'João 1 fundamenta a cristologia do quarto Evangelho através do conceito do Logos divino preexistente que assume carne histórica concreta, superando categorias filosóficas helênicas e oráculos do Antigo Testamento. A encarnação revela o caráter visível e acessível da glória paternal, enquanto o despojamento radical de João Batista orienta o discipulado a reconhecer no Cordeiro sacrificial o único centro da redenção e da mediação cósmica entre o céu e a humanidade.',
    life_application: 'Viva com a certeza de que a luz da verdade é capaz de dissipar qualquer escuridão existencial ou desânimo que se apresente na sua jornada. Cultive a humildade de João Batista em suas realizações, sabendo reconhecer os méritos alheios e apontando para valores e princípios nobres que transcendem o seu próprio protagonismo.'
  },
  {
    book: 'João',
    chapter: 2,
    section_order: 1,
    section_title: 'O Primeiro Sinal em Caná e a Purificação do Templo: O Vinho Excelente e o Santuário do Corpo',
    verse_range: '1-25',
    biblical_text: 'Presença de Jesus, Sua mãe e discípulos num banquete de casamento em Caná da Galileia; intervenção de Maria ao esgotar-se o vinho da celebração e a resposta sobre a Sua hora ainda não ter chegado, instruindo os serventes a cumprirem tudo o que Ele determinasse; ordem para encher seis talhas de pedra destinadas à purificação ritual judaica com água até à borda, transformada em vinho de qualidade superior ao ser levado ao mestre-sala, manifestando a Sua glória e despertando a fé dos discípulos como primeiro sinal; subida a Jerusalém por ocasião da Páscoa judaica e entrada no templo expulsando vendedores de bois, ovelhas e pombas e derrubando as mesas dos cambistas com azorrague de cordas em zelo ardente pela casa paterna; confronto com autoridades que exigem credenciais prodigiosas, respondidas com o enigma profético de derrubarem aquele santuário para que em três dias Ele o reerguesse, referindo-se à ressurreição do templo do Seu próprio corpo; e a recusa prudente de confiar na adesão superficial de multidões motivadas apenas por prodígios exteriores por conhecer o que reside no íntimo do ser humano.',
    exposition: 'O capítulo 2 inaugura o ciclo dos sinais joaninos redefinindo as estruturas cerimoniais do judaísmo do Segundo Templo. A transformação das águas da purificação veterotestamentária no vinho abundante da graça messiânica sela a chegada do banquete nupcial escatológico; a intervenção no santuário desmantela o comércio sacrílego da fé e desloca a habitação definitiva da presença divina dos edifícios de pedra para o corpo ressurreto de Cristo.',
    life_application: 'Elimine qualquer postura de comodismo ou comercialização nas suas atitudes de fé, tratando os compromissos sagrados com zelo, reverência e honestidade. Esteja aberto à transformação profunda que a verdade pode operar em circunstâncias difíceis, convertendo carências e crises em ocasiões de abundância e renovação ética.'
  },
  {
    book: 'João',
    chapter: 3,
    section_order: 1,
    section_title: 'O Novo Nascimento e a Dádiva do Filho: O Diálogo com Nicodemos e a Grandeza do Amor Paternal',
    verse_range: '1-36',
    biblical_text: 'Visita noturna de Nicodemos, mestre respeitado e líder do Sinédrio, reconhecendo a autoridade docente dos sinais messiânicos; instrução taxativa sobre a necessidade indispensável de nascer de novo da água e do Espírito para poder contemplar e adentrar o Reino de Deus; analogia do vento soberano cuja voz se escuta mas cuja origem e rumo escapam ao controle humano, ilustrando a operação regeneradora do Espírito; recordação profética da serpente de bronze alçada por Moisés no deserto como prefiguração da exaltação do Filho do Homem para que todo o que n\'Ele crer tenha a vida eterna; declaração solene do amor imenso de Deus que entregou o Seu Filho unigênito para salvar a humanidade e não para condenar o mundo; diagnóstico do juízo ético onde a luz veio ao mundo mas as pessoas preferiram as trevas por causa de suas obras danosas; atividade batismal paralela na Judeia e a contenda sobre purificação que enseja o testemunho final de João Batista, alegrando-se como amigo do noivo e proclamando que é mister que Cristo cresça e ele diminua; e a afirmação de que Aquele que vem do alto está acima de tudo e concede o Espírito sem medida.',
    exposition: 'João 3 articula a teologia da regeneração interior em contraposição ao mero acúmulo de saber acadêmico ou prestígio hierárquico tradicional. O diálogo com Nicodemos estabelece que a entrada no Reino não decorre de nascimento biológico ou adesão intelectual, mas da recreação pneumatológica pelo Espírito; a proclamação do amor cósmico do Pai desmantela noções tribalistas de salvação e ancora a vida eterna na fé autêntica na revelação do Crucificado.',
    life_application: 'Não se acomode em conquistas passadas, diplomas ou posições sociais formais; busque uma renovação interior e ética constante que transforme suas disposições íntimas. Pratique o desprendimento do ego no convívio comunitário, alegrando-se sinceramente com a elevação e os sucessos legítimos das outras pessoas.'
  },
  {
    book: 'João',
    chapter: 4,
    section_order: 1,
    section_title: 'A Água Viva e a Adoração em Espírito: A Samaritana junto ao Poço e a Cura do Filho do Nobre',
    verse_range: '1-54',
    biblical_text: 'Travessia voluntária por Samaria cansado da caminhada e assentando-se junto à fonte de Jacó em Sicar ao meio-dia; pedido surpreendente de água a uma mulher samaritana que rompe barreiras étnicas e de gênero arraigadas; diálogo sobre a água viva que sacia a sede existencial tornando-se fonte a jorrar para a vida eterna; revelação lúcida da vida familiar da interlocutora despertando a percepção de Sua dignidade profética; debate sobre o monte sagrado de Gerizim ou o templo de Jerusalém superado pela revelação de que a adoração autêntica que o Pai procura não depende de geografia, mas de ocorrer em espírito e em verdade; autorrevelação explícita de Sua identidade messiânica acolhida pela mulher que deixa o cântaro e convoca a cidade inteira; lição aos apóstolos sobre o Seu alimento ser o cumprimento da vontade paterna contemplando campos já brancos para a colheita; acolhimento e fé de muitos samaritanos confessando-O como Salvador do mundo; retorno à Galileia em Caná onde um nobre régio de Cafarnaum suplica a cura de seu filho agonizante, confiando na palavra à distância e constatando o restabelecimento da saúde exatamente na mesma hora em que a promessa fora declarada, crendo ele e toda a sua casa como segundo sinal.',
    exposition: 'O capítulo 4 quebra convenções discriminatórias do mundo antigo ao colocar uma mulher samaritana de vida fragmentada no centro do diálogo teológico sobre a verdadeira adoração. A superação de polarizações geográficas sacras funda a adoração na comunhão interior com a verdade; o segundo sinal consolida a eficácia soberana da palavra messiânica que opera a cura física e regeneradora à distância, desvinculada de contatos mágicos imediatos.',
    life_application: 'Abandone preconceitos sociais, religiosos ou culturais que impeçam o diálogo sincero e o acolhimento fraterno com qualquer ser humano. Pratique uma espiritualidade autêntica alicerçada na honestidade de coração e na integridade moral cotidiana, em vez de se limitar a rituais exteriores.'
  },
  {
    book: 'João',
    chapter: 5,
    section_order: 1,
    section_title: 'O Tanque de Betesda e o Quádruplo Testemunho: A Cura no Sábado e a Igualdade de Obras com o Pai',
    verse_range: '1-47',
    biblical_text: 'Subida a Jerusalém por ocasião de uma festa judaica junto à porta das ovelhas no reservatório de Betesda com cinco pórticos repletos de enfermos, cegos e coxos; encontro com um homem paralisado havia trinta e oito anos que não possuía ninguém para o auxiliar até às águas agitadas; ordem direta de autoridade para levantar-se, tomar o leito e andar, restabelecendo-o imediatamente; interpelação hostil de chefes religiosos pelo transporte do leito no dia de sábado; encontro no templo advertindo o homem a não permanecer no erro; perseguição aberta a Jesus por agir no sábado, refutada pela declaração de que o Pai trabalha continuamente na preservação da vida e Ele próprio trabalha; indignação pelo fato de chamar Deus de Seu próprio Pai igualando-Se a Ele; apologia solene de que o Filho nada faz por Si mesmo além do que vê o Pai realizar, tendo autoridade para vivificar e exercer juízo universal com honra devida idêntica; garantia de passagem da morte para a vida a quem ouve a Sua palavra e crê no Pai; e apresentação do quádruplo testemunho que valida Sua missão: o testemunho histórico de João Batista, as obras portentosas recebidas do Pai, o testemunho íntimo do próprio Pai e o testemunho profético das Escrituras de Moisés, denunciando a recusa motivada pela busca de honras humanas mútuas.',
    exposition: 'João 5 aprofunda a cristologia das prerrogativas divinas de Jesus ante a acusação de quebra da lei sabática. Ao afirmar a continuidade da atividade restauradora do Pai na história humana, Jesus reivindica autoridade soberana sobre o tempo sagrado e sobre o destino ontológico da humanidade; a recusa das lideranças em aceitar o testemunho das próprias Escrituras revela a cegueira provocada pela vaidade corporativa e pelo monopólio do prestígio clerical.',
    life_application: 'Não permita que a acomodação ou o hábito da frustração prolongada paralise a sua capacidade de se erguer e avançar perante as dificuldades da vida. Busque a aprovação que brota da integridade de suas ações e da consciência limpa perante Deus, em vez de pautar a sua conduta pela aprovação ou elogio superficial dos outros.'
  },
  {
    book: 'João',
    chapter: 6,
    section_order: 1,
    section_title: 'A Multiplicação e o Pão da Vida: O Mar Revolto, o Maná Espiritual e a Confissão de Fidelidade',
    verse_range: '1-71',
    biblical_text: 'Travessia para a outra margem do mar da Galileia com grande multidão atraída pelos sinais em enfermos; subida ao monte na proximidade da Páscoa testando Filipe sobre a provisão de alimentos; intervenção de André indicando um jovem com cinco pães de cevada e dois pequenos peixes; ordem para todos se reclinarem na relva, seguida de ação de graças e distribuição abundante saciando cinco mil homens com recolhimento de doze cestos de sobras; tentativa popular de coroá-l\'O rei pela força política, evitada pela retirada solitária para a montanha; descida dos discípulos à noite sob tempestade e ventos contrários, alcançados por Jesus caminhando sobre o lago acalmando o pavor com Sua presença pacificadora; procura da multidão no dia seguinte em Cafarnaum, admoestada a trabalhar não pelo alimento perecível mas pelo que dura para a vida eterna; pedido de sinal comparado ao maná de Moisés superado pela proclamação solene de que Ele é o Pão da Vida que desceu do céu, assegurando que quem a Ele vai não terá fome e quem n\'Ele crer jamais terá sede; murmuração pelo Seu arrazoado humilde de genealogia galileia; aprofundamento do discurso afirmando a necessidade de comunhão profunda com Sua carne e sangue sacrificados pelo mundo para ter a vida e a ressurreição no último dia; escândalo e deserção de muitos discípulos que acham a doutrina dura; interrogação aos Doze se também desejam partir, respondida pela memorável confissão de Simão Pedro: "Senhor, para quem iremos nós? Tu tens as palavras da vida eterna"; e a advertência lúcida sobre a presença do traidor no colegiado.',
    exposition: 'O capítulo 6 desenvolve a teologia eucarística e sacramental da encarnação no discurso do Pão da Vida. Ao recusar o messianismo utilitarista e político que buscava apenas pão material e hegemonia nacional, Jesus desconcerta seguidores imediatistas; a exigência de assimilação vital de Sua vida sacrificada expõe a linha divisória entre o discipulado de conveniência e a fidelidade incondicional articulada na confissão petrina.',
    life_application: 'Examine com sinceridade quais são as motivações reais que guiam as suas convicções morais e espirituais, evitando o interesseiro imediatismo que só busca vantagens temporais. Mantenha a lealdade aos valores duradouros da verdade mesmo quando o ambiente ao redor abandonar os compromissos éticos.'
  },
  {
    book: 'João',
    chapter: 7,
    section_order: 1,
    section_title: 'A Festa dos Tabernáculos e os Rios de Água Viva: A Origem Questionada e a Intervenção de Nicodemos',
    verse_range: '1-53',
    biblical_text: 'Permanência na Galileia para evitar hostilidades homicidas na Judeia e a pressão de Seus irmãos para que Se exibisse publicamente em Jerusalém durante a Festa dos Tabernáculos, respondida pela consciência de que a Sua hora ainda não havia chegado; subida reservada ao evento e as discussões anônimas na capital sobre Sua retidão ou suposta sedução popular; ensino em pleno templo na metade da festa assombrando os ouvintes com Sua erudição não diplomada, afirmando que Sua doutrina provém daquele que O enviou e que quem deseja cumprir a vontade divina discernirá sua autenticidade; defesa da cura sabática fundamentada na justiça real que supera a circuncisão cerimonial; perplexidade dos moradores ao vê-l\'O ensinar com liberdade enquanto líderes tentam prendê-l\'O sem êxito por não ter chegado a Sua hora; proclamação em alta voz no último e solene dia festivo convidando todo o que tem sede a ir a Ele e beber, profetizando que do seu íntimo correrão rios de água viva em alusão ao Espírito que seria concedido após a exaltação; divisão aguda entre o povo debatendo se o Cristo poderia surgir da Galileia quando as profecias citavam Belém e a linhagem de Davi; retorno dos guardas enviados pelo Sinédrio sem cumprir a ordem de prisão, confessando atônitos que nunca homem algum falou como Ele; zombaria dos fariseus que desprezam a multidão como maldita; e a corajosa objeção jurídica de Nicodemos cobrando o respeito à Lei antes de condenar qualquer pessoa, repelido com desprezo pelos seus pares.',
    exposition: 'João 7 retrata o ápice da tensão dialética e política no coração cultual de Israel durante a liturgia das libações de água dos Tabernáculos. Ao declarar-Se como a fonte perene do Espírito Santo prometido pelos profetas, Jesus transcende a ritualística memorialista do templo; o testemunho desconcertado dos próprios oficiais romanos e a intervenção legal de Nicodemos desnudam a tirania corporativista dos magistrados que rejeitam o escrutínio honesto dos fatos.',
    life_application: 'Não julgue pessoas ou acontecimentos com base em impressões superficiais ou preconceitos regionais e acadêmicos; avalie as questões com justiça e discernimento ético reto. Tenha a coragem cívica e moral de exigir respeito à verdade e aos direitos alheios, mesmo quando estiver em minoria perante pressões de grupos intolerantes.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'joao' OR book = 'João') AND chapter = ?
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
    console.log(`✓ João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 7 de João...');
seed();
console.log('Primeiro lote de João concluído com êxito!');
