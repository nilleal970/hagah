import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Tiago',
    chapter: 1,
    section_order: 1,
    section_title: 'A Provação da Fé, a Sabedoria Celestial e a Prática Efetiva da Palavra',
    verse_range: '1-27',
    biblical_text: 'Abertura de Tiago, servo de Deus e do Senhor Jesus Cristo, às doze tribos da dispersão com saudações; exortação para considerar motivo de imensa alegria o passar por diversas provações, cientes de que a prova da fé produz perseverança com obra completa tornando o crente íntegro e sem carência; convite a pedir sabedoria a Deus que a todos dá generosamente sem censura, exigindo oração com fé sem hesitação pois quem vacila é como a onda do mar agitada pelo vento; advertência de que o homem de mente dividida é inconstante em todos os seus caminhos; exaltação do irmão humilde em sua dignidade e do rico em sua humilhação ante a efemeridade das riquezas comparadas à flor da relva ressequida pelo sol ardente; bem-aventurança do indivíduo que suporta a provação recebendo a coroa da vida prometida aos que amam ao Senhor; esclarecimento de que ninguém ao ser tentado deve dizer que é tentado por Deus, pois Deus não pode ser tentado pelo mal e a ninguém tenta, procedendo a tentação da própria cobiça que atrai, seduz e dá à luz o pecado, o qual consumado gera a morte; proclamação de que toda boa dádiva e dom perfeito procedem do alto, do Pai das luzes em Quem não há variação nem sombra de mudança; geração voluntária pela palavra da verdade para sermos primícias de Suas criaturas; preceito de prudência: pronto para ouvir, tardio para falar e tardio para irar-se porquanto a ira humana não produz a justiça divina; rejeição de toda impureza acolhendo com mansidão a palavra implantada capaz de salvar a alma; imperativo ético solene: sede praticantes da palavra e não simples ouvintes enganando a vós mesmos; comparação daquele que apenas ouve e não pratica ao homem que contempla seu rosto natural no espelho e se retira esquecendo imediatamente como era; constatação de que quem atenta na lei perfeita da liberdade perseverando nela será bem-aventurado no que realizar; advertência contra o engano de quem se considera religioso sem refrear a própria língua; e a definição da verdadeira religião pura e imaculada perante Deus: visitar os órfãos e as viúvas em suas tribulações e guardar-se incontaminado do mundo.',
    exposition: 'Tiago 1 articula a sabedoria prática judaico-cristã combatendo a dissociação alienante entre a fé verbalizada e a integridade moral no cotidiano. O autor ressignifica as provações como disciplina pedagógica de resiliência, desfazendo a ilusão estóica ou teológica que imputa o mal a Deus e desmascarando a psicologia da tentação gerada pelo desejo egocêntrico desordenado; o espelho da lei perfeita da liberdade exige a tradução imediata da palavra ouvida em ação solidária aos vulneráveis (órfãos e viúvas) e domínio do próprio discurso.',
    life_application: 'Encare os momentos difíceis com serenidade e maturidade, buscando neles o fortalecimento da paciência e da firmeza de caráter. Seja mais rápido para ouvir e ponderar do que para falar com precipitação ou irritação, aplicando na prática diária os princípios de empatia, honestidade e socorro concreto àqueles que enfrentam desamparo.'
  },
  {
    book: 'Tiago',
    chapter: 2,
    section_order: 1,
    section_title: 'O Repúdio à Parcialidade e a Demonstração da Fé pelas Obras',
    verse_range: '1-26',
    biblical_text: 'Admoestação intransigente contra a acepção de pessoas na fé em nosso glorioso Senhor Jesus Cristo; ilustração dramática do homem com anéis de ouro e roupas suntuosas recebido com honra e assento privilegiado na congregação enquanto o pobre em vestes andrajosas é relegado ao chão ou a um canto inferior, denunciando discriminações classistas fundamentadas em juízos perversos; recordação de que Deus escolheu os que são pobres aos olhos deste mundo para serem ricos na fé e herdeiros do Reino prometido aos que O amam, reprovando o desprezo ao desvalido enquanto os ricos economicamente oprimem, arrastam aos tribunais e blasfemam o bom nome sobre vós invocado; dever de cumprir a lei real das Escrituras: amarás o teu próximo como a ti mesmo; denúncia de transgressão integral da Lei para quem tropeça num único ponto, pois o mesmo Deus que proibiu o adultério proibiu o homicídio; imperativo de falar e agir sob o padrão da lei da liberdade, cientes de que o juízo será impiedoso com quem não exerceu misericórdia visto que a misericórdia triunfa sobre o juízo; indagação contundente sobre a utilidade da fé destituída de obras indagando se tal crença inerte pode salvar; exemplo prático do irmão ou irmã desprovidos de alimento e roupa a quem se diz palavras piedosas de paz e aquecimento sem oferecer o suprimento material necessário; declaração do axioma lapidar: a fé se não tiver obras é morta em si mesma; confronto retórico exigindo: mostra-me a tua fé sem obras e eu te mostrarei a minha fé pelas minhas obras; advertência aos que se jactam de crer num só Deus lembrando que até os demônios creem nisso e estremecem; prova histórica de Abraão justificado pelas obras ao oferecer Isaque sobre o altar onde a fé cooperou com suas ações sendo aperfeiçoada nas obras, cumprindo-se a Escritura que lhe imputou justiça sendo chamado amigo de Deus; o exemplo de Raabe a prostituta justificada ao acolher os mensageiros e enviá-los por outro caminho; e a sentença final: assim como o corpo sem o espírito é morto, também a fé sem obras é morta.',
    exposition: 'O segundo capítulo desfecha um ataque demolidor contra o favoritismo social nas comunidades cristãs e contra a pseudo-ortodoxia inoperante. Tiago define a misericórdia ativa como cumprimento da lei régia da fraternidade, refutando qualquer crença meramente confessional ou intelectualista desvinculada da justiça econômica e da partilha material; a analogia do corpo desprovido de fôlego vital estabelece as obras de amor e acolhimento como a própria respiração orgânica e indissociável da fé autêntica.',
    life_application: 'Trate todas as pessoas com igual consideração, dignidade e acolhimento, sem bajular os que possuem bens ou prestígio nem desvalorizar quem vive com simplicidade. Não se contente com boas intenções teóricas ou palavras piedosas desprovidas de ação, demonstrando suas convicções morais através de atos práticos de generosidade, justiça e apoio mútuo.'
  },
  {
    book: 'Tiago',
    chapter: 3,
    section_order: 1,
    section_title: 'O Freio da Língua e as Duas Sabedorias: A Terrena e a Celestial',
    verse_range: '1-18',
    biblical_text: 'Advertência pastoral para que nem muitos se tornem mestres sabendo que receberemos juízo com maior rigor porquanto todos tropeçamos em muitas coisas; afirmação de que quem não tropeça na palavra é homem perfeito capaz de refrear também o corpo inteiro; metáforas ilustrativas: os freios postos na boca dos cavalos para governar todo o corpo e os lemes minúsculos que pilotam grandes navios impelidos por fortes ventos ao comando do piloto; caracterização da língua como pequeno membro que se jacta de grandes coisas comparada a uma fagulha capaz de incendiar uma floresta imensa; definição da língua como um fogo, mundo de iniquidade colocado entre nossos membros contaminando todo o corpo e inflamando o curso da existência inflamada ela mesma pelo inferno; constatação de que toda espécie de feras, aves, répteis e animais marinhos é domada pela natureza humana mas nenhum ser humano consegue domar a língua, mal incontido e repleto de veneno mortífero; denúncia da incoerência ética da duplicidade verbal onde com a mesma língua bendizemos ao Senhor e Pai e com ela amaldiçoamos aos homens feitos à semelhança divina, alertando de que da mesma boca procedem bênção e maldição o que não deve ocorrer; analogias da natureza: pode porventura a fonte brotar pelo mesmo manancial água doce e amarga, ou a figueira produzir azeitonas e a videira figos; apelo ao indivíduo sábio e entendido para demonstrar suas obras com mansidão de sabedoria; reprovação da inveja amarga e do sentimento faccioso no coração que contradizem a verdade; diagnóstico de que essa sabedoria não provém do alto mas é terrena, animal e demoníaca onde há perturbação e toda obra má; e a sublime descrição da sabedoria que vem do alto: primeiramente pura, depois pacífica, moderada, tratável, cheia de misericórdia e de bons frutos, imparcial e sem hipocrisia, cujo fruto da justiça é semeado em paz para os que constroem a paz.',
    exposition: 'Tiago 3 desenvolve a mais penetrante anatomia da comunicação moral do Novo Testamento, desmascarando a toxicidade destrutiva do discurso manipulador na liderança comunitária. O autor identifica na língua um potencial devastador de cisão e difamação que desvirtua a própria identidade da fé; o contraste definitivo entre a sabedoria carnal facciosa e a sabedoria celestial pura e pacífica vincula a verdadeira competência espiritual não ao volume da retórica, mas à pacificação ativa, à imparcialidade e à bondade sem fingimento.',
    life_application: 'Vigie as suas palavras e o tom de suas conversas diárias, evitando comentários maldosos, fofocas ou críticas precipitadas que ferem a honra de terceiros e provocam divisões. Busque cultivar a sabedoria que age com calma, moderação, justiça e acolhimento sincero, trabalhando para construir ambientes serenos e harmoniosos.'
  },
  {
    book: 'Tiago',
    chapter: 4,
    section_order: 1,
    section_title: 'O Fim das Contendas, a Humildade perante Deus e a Fragilidade do Amanhã',
    verse_range: '1-17',
    biblical_text: 'Diagnóstico das causas dos conflitos e disputas na comunidade: as paixões egoístas que guerreiam nos próprios membros físicos; cobiça frustrada que conduz a brigas, assassinatos de reputação e hostilidade recíproca; ineficácia dos pedidos motivados pelo egoísmo para esbanjar em prazeres pessoais; censura dura aos adúlteros espirituais alertando que a amizade com os padrões do mundo constitui inimizade contra Deus, tornando-se inimigo divino quem quer ser amigo do mundo; afirmação de que a Escritura não fala em vão e o Espírito anela por nós com zelo ardente concedendo graça maior conforme a sentença: Deus resiste aos soberbos mas concede graça aos humildes; imperativo de disciplina moral: sujeitai-vos a Deus, resisti ao diabo e ele fugirá de vós; aproximai-vos de Deus e Ele se aproximará de vós; purificai as mãos pecadores e limpai os corações vós de ânimo dobre; convite ao lamento e pranto penitente transformando riso frívolo em reflexão profunda; mandamento solene: humilhai-vos perante o Senhor e Ele vos exaltará; proibição de difamar e julgar o irmão tornando-se juiz arrogante da própria Lei visto que um só é Legislador e Juiz capaz de salvar e destruir; interpelação aos comerciantes presunçosos que planejam ir a determinada cidade passar um ano negociando e obtendo lucros ignorando o que acontecerá amanhã; advertência sobre a efemeridade da existência humana comparada a uma névoa que surge por um momento e logo se desfaz; diretriz ética para dizer: Se o Senhor quiser viveremos e faremos isto ou aquilo; reprovação da jactância em arrogância egoísta declarando tal ostentação maligna; e a consagração do princípio da omissão moral: aquele que sabe fazer o bem e não o faz comete pecado.',
    exposition: 'O quarto capítulo expõe a idolatria dos desejos desordenados que cinde o tecido social e transforma a oração em consumo narcisista. Tiago exige uma ruptura inequívoca com o sistema de valores predadores da sociedade pagã prescrevendo o rebaixamento voluntário do ego perante o Criador; a crítica à autossuficiência econômica mercantilista desarma a prepotência humana ao revelar a contingência da vida diante da providência soberana, culminando na definição do pecado por negligência do bem deliberado.',
    life_application: 'Não permita que ambições egoístas ou a busca cega pelo sucesso provoquem contendas e atritos nos seus ambientes de convívência. Reconheça a fragilidade e a brevidade do tempo presente, planejando o seu futuro com prudência e humildade, e nunca deixe de estender a mão para fazer o bem sempre que a oportunidade estiver ao seu alcance.'
  },
  {
    book: 'Tiago',
    chapter: 5,
    section_order: 1,
    section_title: 'O Alerta aos Opressores, a Paciência do Lavrador e a Força da Oração Intercessora',
    verse_range: '1-20',
    biblical_text: 'Denúncia profética aos ricos avarentos chamando-os ao pranto pelas desgraças iminentes; apodrecimento das riquezas, vestes consumidas pela traça e corrosão do ouro e prata servindo de testemunho contra eles e devorando a carne como fogo por haverem entesourado nos últimos dias; clamor dos salários retidos com fraude dos trabalhadores que ceifaram os campos chegando aos ouvidos do Senhor dos Exércitos; condenação da vida entregue ao luxo e deleite engordando os corações no dia da matança ao condenarem e matarem o justo que não lhes resiste; apelo aos crentes para aguardarem com paciência até à vinda do Senhor contemplando o exemplo do lavrador que espera pacientemente o precioso fruto da terra aguardando a chuva temporã e serôdia; imperativo para fortalecer o coração na proximidade da vinda do Senhor sem murmurar uns contra os outros para não serdes julgados com o Juiz às portas; recordação do sofrimento e perseverança dos profetas que falaram no nome do Senhor e a paciência de Jó contemplando o desfecho operado pelo Senhor cheio de compaixão e misericórdia; advertência prioritária proibindo jurar pelo céu, pela terra ou qualquer juramento, limitando a palavra ao sim, sim e ao não, não para não cair em condenação; instruções práticas de assistência espiritual: está alguém entre vós aflito faça oração; está alguém alegre cante louvores; está alguém enfermo chame os presbíteros da igreja para que orem sobre ele ungindo-o com óleo em nome do Senhor; certeza de que a oração da fé salvará o enfermo com o Senhor o restabelecendo e havendo cometido pecados ser-lhe-ão perdoados; mandamento de confessar as faltas uns aos outros e orar uns pelos outros para cura fraterna; enunciação do poder dinâmico: a oração fervorosa do justo tem grande eficácia; o modelo de Elias homem sujeito aos mesmos sentimentos que orou com insistência para que não chovesse e por três anos e seis meses não choveu sobre a terra, orando novamente abrindo-se os céus para dar chuva e a terra produzir seu fruto; e a comovente conclusão salvífica: se alguém entre vós se desviar da verdade e alguém o fizer voltar saiba que quem converte o pecador do erro de seu caminho salvará da morte a alma dele e cobrirá uma multidão de pecados.',
    exposition: 'Tiago 5 encerra a epístola com a retórica dos profetas bíblicos de condenação à exploração do trabalho humano e à retenção criminosa de salários. O autor ancora a esperança da comunidade na parusia soberana, orientando a congregação para a mútua confidência, desmistificação de juramentos e assistência física e espiritual aos enfermos por meio da oração eficaz; o fecho do livro subordina toda a vida comunitária ao zelo compassivo pela restauração fraterna do irmão vulnerável.',
    life_application: 'Seja justo e rigorosamente honesto em todas as relações contratuais e financeiras, valorizando e remunerando com dignidade o trabalho daqueles que colaboram com você. Diante das dificuldades, cultive a paciência serena e recorra à oração sincera e à comunhão fraterna, dedicando-se com compaixão a resgatar e encorajar pessoas queridas que se perderam pelo caminho.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'tiago' OR book = 'Tiago') AND chapter = ?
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
    console.log(`✓ Tiago ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 5 de Tiago...');
seed();
console.log('Epístola de Tiago selada integralmente com sucesso!');
