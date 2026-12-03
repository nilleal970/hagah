import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: '1 Pedro',
    chapter: 1,
    section_order: 1,
    section_title: 'A Viva Esperança da Ressurreição, o Resgate pelo Sangue e a Santidade de Vida',
    verse_range: '1-25',
    biblical_text: 'Abertura apostólica de Pedro aos peregrinos da dispersão no Ponto, Galácia, Capadócia, Ásia e Bitínia, eleitos segundo a presciência de Deus Pai na santificação do Espírito para a obediência e aspersão do sangue de Jesus Cristo com votos de graça e paz multiplicadas; bendito o Deus e Pai de nosso Senhor Jesus Cristo que segundo Sua imensa misericórdia nos regenerou para uma viva esperança mediante a ressurreição de Jesus Cristo dentre os mortos para uma herança incorruptível, imaculada e que não se desfaz reservada nos céus para vós que sois guardados pelo poder de Deus mediante a fé para a salvação prestes a ser revelada no último tempo; motivo de regozijo ainda que no presente momento seja necessário passar por várias provações para que a autenticidade da fé, mais preciosa que o ouro que perece mesmo purificado pelo fogo, resulte em louvor, glória e honra na revelação de Jesus Cristo a Quem amais sem O terdes visto e em Quem credes exultando com alegria indizível e cheia de glória alcançando a meta da fé que é a salvação da alma; investigação diligente dos profetas antigos acerca dessa graça e sofrimentos do Messias revelados pelo Espírito que neles operava, coisas nas quais até os anjos anseiam perscrutar; imperativo para cingir o entendimento, ser sóbrio e pôr a esperança inteiramente na graça trazida na revelação de Cristo; como filhos obedientes não vos moldeis às paixões do tempo de ignorância antes sede santos em toda conduta conforme Aquele que vos chamou é santo; consciência do resgate operado não com prata ou ouro perecíveis da fútil maneira de viver herdada dos pais mas com o precioso sangue de Cristo como Cordeiro sem defeito e sem mancha predestinado antes da criação do mundo e manifestado nos últimos tempos; amor fraternal sincero e fervoroso gerados de novo pela palavra viva e eterna de Deus, lembrando que toda carne é como a relva e sua glória como a flor da erva que seca e cai mas a palavra do Senhor permanece para sempre.',
    exposition: '1 Pedro 1 estabelece o alicerce escatológico da esperança do crente no contexto do exílio e da marginalização social no império romano. O apóstolo redefine as tribulações históricas como forja necessária de apuração da fé genuína, contrastando o ouro material transitório com a herança incorruptível garantida pela ressurreição corporal de Cristo; o resgate pelo sangue vicário do Cordeiro instaura uma ética de santidade prática e amor comunitário desapegado de antigas tradições fúteis, ancorado na perenidade da Palavra viva de Deus.',
    life_application: 'Encare os momentos de incompreensão e dificuldade como testes de amadurecimento que fortalecem a sua integridade e revelam o que é realmente essencial em sua vida. Cultive a esperança serena e aja com santidade, retidão e empatia diária com as pessoas ao seu redor, valorizando o que é eterno acima de ganhos materiais passageiros.'
  },
  {
    book: '1 Pedro',
    chapter: 2,
    section_order: 1,
    section_title: 'O Edifício das Pedras Vivas, o Povo Escolhido e o Exemplo do Servo Sofredor',
    verse_range: '1-25',
    biblical_text: 'Despojamento de toda malícia, dolo, fingimentos, invejas e todas as maledicências, desejando ardentemente o puro leite espiritual para o crescimento na salvação visto que já provastes que o Senhor é bom; aproximação de Cristo como pedra viva rejeitada pelos homens mas escolhida e preciosa para Deus sendo vós próprios pedras vivas edificadas para formar casa espiritual e sacerdócio santo para oferecer sacrifícios espirituais agradáveis a Deus por Jesus Cristo; citação de Isaías sobre a pedra de esquina preciosa assentada em Sião em que quem crer não será envergonhado; honra para os que creem mas pedra de tropeço e rocha de escândalo para os desobedientes; proclamação da identidade comunitária: vós porém sois linhagem escolhida, sacerdócio real, nação santa, povo de propriedade exclusiva de Deus para proclamar as virtudes dAquele que vos chamou das trevas para a Sua maravilhosa luz, outrora não povo mas agora povo de Deus outrora desprovidos de misericórdia mas agora alcançados por ela; apelo aos peregrinos para absterem-se de paixões carnais mantendo conduta exemplar entre os gentios para que no dia da visitação glorifiquem a Deus ao observarem as vossas boas obras; submissão cívica às autoridades humanas constituídas por amor do Senhor, calando a ignorância dos insensatos pela prática do bem; uso da liberdade como servos de Deus e não como pretexto para o mal: honrai a todos, amai os irmãos, temei a Deus, honrai o rei; dever dos servos de suportarem com paciência também os senhores difíceis por ser grato suportar agruras ao fazer o bem; e o paradigma supremo de Cristo que sofreu em nosso lugar deixando exemplo para seguir Seus passos: Ele não cometeu pecado nem engano foi achado em Sua boca, insultado não revidava, sofrendo não ameaçava antes entregava-se Àquele que julga com justiça, levando Ele mesmo nossos pecados em Seu corpo sobre o madeiro para que mortos para o pecado vivamos para a justiça, por cujas chagas fostes curados, retornando agora ao Pastor e Bispo das vossas almas.',
    exposition: 'O segundo capítulo edifica a identidade sacerdotal da comunidade eclesial contraposta à marginalização da diáspora. Pedro subverte a arquitetura cúltica imperial e judaica transformando os crentes em pedras vivas do novo templo cósmico erigido sobre o Messias rejeitado; a ética da submissão cívica e da paciência perante a injustiça é cristologicamente fundamentada no cântico do Servo Sofredor de Isaías, cuja recusa ao revide e entrega confiante ao Juiz soberano quebram a espiral da violência e inauguram a cura moral da humanidade.',
    life_application: 'Não responda a insultos, provocações ou injustiças no mesmo tom agressivo, utilizando a firmeza moral, o silêncio sábio e o compromisso com o bem para desarmar conflitos. Viva com honestidade e dignidade cívica, lembrando-se de que o seu comportamento ético no cotidiano tem poder muito maior de persuasão do que discursos ruidosos.'
  },
  {
    book: '1 Pedro',
    chapter: 3,
    section_order: 1,
    section_title: 'A Harmonia nos Lares, a Resposta com Mansidão e a Vitória de Cristo',
    verse_range: '1-22',
    biblical_text: 'Orientações às esposas para que procedam com respeito aos seus maridos a fim de que os que não obedecem à palavra sejam ganhos sem palavras pelo comportamento puro e reverente, priorizando a beleza interior do coração no incorruptível ornato de um espírito manso e tranquilo de grande valor diante de Deus a exemplo de Sara que obedecia a Abraão; dever dos maridos de viver com sabedoria com suas esposas dando honra à mulher como parte mais frágil e coerdeira da graça da vida para que as orações não sofram impedimento; exortação a todos para que tenham o mesmo sentimento, sejam compassivos, amem fraternalmente, sejam misericordiosos e humildes; não retribuindo mal com mal ou injúria com injúria antes abençoando sabendo que para isso fostes chamados para herdar bênção; citação do Salmo de que quem quer amar a vida e ver dias felizes refreie a sua língua do mal e os lábios da falsidade, afaste-se do mal, faça o bem e busque a paz; os olhos do Senhor estão sobre os justos e Seus ouvidos atentos às suas orações; serenidade diante de perseguições sem temor ou perturbação; mandamento: santificai a Cristo como Senhor em vossos corações estando sempre preparados para responder com mansidão e respeito a qualquer um que vos pedir a razão da esperança que há em vós; boa consciência para que os caluniadores sejam envergonhados sendo melhor sofrer fazendo o bem se assim for a vontade de Deus do que praticando o mal; proclamação de que Cristo padeceu uma única vez pelos pecados, o justo pelos injustos para conduzir-nos a Deus, morto na carne mas vivificado no espírito pelo qual foi e proclamou aos espíritos em prisão desobedientes no tempo de Noé enquanto a arca era construída; tipologia do batismo salvador como apelo de boa consciência para com Deus pela ressurreição de Cristo que subiu ao céu estando à destra de Deus com anjos, autoridades e potestades a Ele subordinados.',
    exposition: '1 Pedro 3 estrutura a vida doméstica e comunitária sob o princípio do respeito e da não-retaliação transformadora. O apóstolo redefine a beleza e a honra nas relações conjugais fora dos cânones da opressão patriarcal greco-romana, subordinando o casal à corresponsabilidade da graça; a apologia cristã é despida de arrogância intelectiva e revestida de mansidão e reverência existencial, enquanto a vitória de Cristo sobre as forças rebeldes e Sua exaltação cósmica asseguram o triunfo final da boa consciência sobre qualquer opressão terrena.',
    life_application: 'Trate com respeito, deferência e cuidado carinhoso as pessoas com quem você convive no lar e no trabalho, evitando cobranças ásperas ou competições de ego. Ao defender suas ideias ou convicções morais, faça-o sempre com cordialidade, serenidade e argumentos sólidos, sem perder a compostura e preservando a boa consciência em todas as situações.'
  },
  {
    book: '1 Pedro',
    chapter: 4,
    section_order: 1,
    section_title: 'O Fim das Dissoluções Pagãs, a Mordomia dos Dons e o Sofrer como Cristão',
    verse_range: '1-19',
    biblical_text: 'Armai-vos do mesmo pensamento de Cristo que sofreu na carne, visto que quem padeceu na carne rompeu com o pecado para não mais viver o restante do tempo terreno segundo as paixões humanas mas segundo a vontade de Deus; basta o tempo decorrido para satisfazer a vontade dos gentios andando em libertinagens, paixões desenfreadas, bebedeiras, orgias, banquetes dissolutos e idolatria abominável; estranhamento dos ímpios por não correrdes com eles no mesmo excesso de devassidão difamando-vos, os quais prestarão contas Àquele que está pronto para julgar vivos e mortos; fim de todas as coisas que se aproxima exigindo prudência e sobriedade na oração; imperativo prioritário: cultivai amor intenso uns para com os outros pois o amor cobre multidão de pecados; hospitalidade mútua sem murmuração; cada um exercite o dom recebido servindo aos outros como bons despenseiros da multiforme graça de Deus; quem fala fale segundo as palavras de Deus, quem ministra ministre segundo a força que Deus provê para que em tudo Deus seja glorificado por meio de Jesus Cristo a Quem pertencem a glória e o poder pelos séculos dos séculos Amém; exortação para não estranhar o fogo ardente da provação como se coisa extraordinária estivesse acontecendo antes alegrai-vos por serdes coparticipantes dos sofrimentos de Cristo para que na revelação de Sua glória exulteis com júbilo; bem-aventurança perante a difamação por causa do nome de Cristo repousando sobre vós o Espírito da glória e de Deus; alerta para que ninguém sofra como homicida, ladrão, malfeitor ou intrometido em negócios alheios mas se sofre como cristão não se envergonhe antes glorifique a Deus por esse nome; tempo oportuno do juízo que começa pela própria casa de Deus alertando sobre o fim dos desobedientes; e a diretriz final: aqueles que sofrem segundo a vontade de Deus encomendem as suas almas ao fiel Criador na prática contínua do bem.',
    exposition: 'O quarto capítulo estabelece a ruptura existencial irrevogável com o permissivismo hedonista e a pressão social conformista do meio pagão. Pedro articula a ética da urgência escatológica em termos de serviço recíproco e oração lúcida, transformando os dons individuais em serviço desinteressado para a glória de Deus; a perseguição e a difamação social não são anomalias, mas participação na páscoa de Cristo, exigindo dos fiéis a confiança inabalável no Criador e a persistência obstinada na prática da caridade e da justiça.',
    life_application: 'Afaste-se com decisão de hábitos destrutivos, conversas fúteis e ambientes que estimulam a perda do domínio próprio, mesmo que isso cause estranheza ou afastamento de antigos conhecidos. Use as suas habilidades e talentos para servir de apoio aos outros com generosidade, mantendo a firmeza de princípios e a perseverança em fazer o bem mesmo sob críticas injustas.'
  },
  {
    book: '1 Pedro',
    chapter: 5,
    section_order: 1,
    section_title: 'O Encorajamento aos Presbíteros, a Humildade Vigilante e a Firmeza contra o Inimigo',
    verse_range: '1-14',
    biblical_text: 'Apelo aos presbíteros na condição de copresbítero e testemunha dos sofrimentos de Cristo e participante da glória a ser revelada: pastoreai o rebanho de Deus que está sob vosso cuidado com dedicação espontânea segundo a vontade de Deus e não por constrangimento obrigatório, não por ganância de lucros desonestos mas com generosa prontidão; não como dominadores autoritários sobre os que vos foram confiados antes tornando-vos modelos exemplares do rebanho para que na manifestação do Supremo Pastor recebais a imarcescível coroa de glória; orientação aos mais jovens para se submeterem aos presbíteros; mandamento para que todos se revistam de humildade no trato mútuo pois Deus resiste aos soberbos mas dá graça aos humildes; humilhai-vos debaixo da poderosa mão de Deus para que Ele vos exalte no tempo oportuno; lançando sobre Ele toda a vossa ansiedade porque Ele tem cuidado de vós; alerta de sobriedade e vigilância: o diabo vosso adversário anda em derredor bramando como leão buscando a quem possa tragar; resisti-lhe firmes na fé conscientes de que os mesmos sofrimentos estão se cumprindo entre os vossos irmãos espalhados pelo mundo; promessa solene de que o Deus de toda a graça que vos chamou para a Sua eterna glória em Cristo Jesus depois de haverdes sofrido por um pouco vos restaurará, confirmará, fortalecerá e firmará sobre sólidos fundamentos; doxologia: a Ele seja o domínio para todo o sempre Amém; menção a Silvano irmão fiel pelo qual o apóstolo escreveu brevemente exortando e atestando que esta é a verdadeira graça de Deus na qual deveis permanecer firmes; saudações carinhosas da igreja em Babilônia eleita conjuntamente e de Marcos meu filho; despedida com o ósculo de amor: Paz a todos vós que estais em Cristo.',
    exposition: '1 Pedro 5 encerra a epístola com as diretrizes da governança comunitária humilde e da resiliência pastoral. O apóstolo despoja a liderança de qualquer pretensão autocrática ou mercantilista erguendo o serviço desinteressado e o exemplo vivido como os únicos títulos legítimos do pastor perante o Supremo Pastor escatológico; o combate contra as forças destrutivas e a desestabilização da ansiedade é travado pelo despojamento do ego e pela vigilância perseverante, culminando na garantia divina da consolidação inabalável da comunidade provada na forja do sofrimento.',
    life_application: 'Lidere pelo exemplo sereno, pelo respeito e pelo cuidado desinteressado, sem recorrer ao autoritarismo ou buscar vantagens pessoais sobre os outros. Entregue suas preocupações e ansiedades com confiança serena, mantendo a vigilância moral sobre as suas fraquezas e a certeza de que a perseverança no bem constrói um caráter firme e inabalável.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = '1 pedro' OR book = '1 Pedro') AND chapter = ?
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
    console.log(`✓ 1 Pedro ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 5 de 1 Pedro...');
seed();
console.log('Primeira Epístola de Pedro selada integralmente com sucesso!');
