import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Apocalipse',
    chapter: 12,
    section_order: 1,
    section_title: 'A Mulher Vestida de Sol, o Dragão e a Vitória pelo Sangue do Cordeiro',
    verse_range: '1-17',
    biblical_text: 'Visão grandiosa no céu de uma mulher vestida de sol com a lua sob os pés e coroa de doze estrelas sofrendo dores de parto; o surgimento do grande dragão vermelho com sete cabeças e dez chifres cuja cauda arrasta a terça parte das estrelas postando-se para devorar o filho varão destinado a reger as nações com cetro de ferro arrebatado para Deus e Seu trono; refúgio da mulher no deserto por mil duzentos e sessenta dias; confronto cósmico no céu com Miguel e seus anjos derrotando o dragão, a antiga serpente chamada diabo e satanás precipitada para a terra; proclamação da salvação celebrando que os irmãos venceram o acusador pelo sangue do Cordeiro e pela palavra do seu testemunho não amando a própria vida até à morte; e a perseguição à mulher e aos demais de sua descendência que guardam os mandamentos de Deus e mantêm o testemunho de Jesus.',
    exposition: 'Apocalipse 12 sintetiza o conflito cósmico e histórico entre o Reino de Deus e as forças opressoras do mal. A derrota do acusador não decorre de supremacia militar humana, mas do sacrifício vicário de Cristo e da resiliência profética dos mártires, revelando que a fidelidade aos valores divinos vence qualquer perseguição temporal.',
    life_application: 'Mantenha-se firme perante acusações, hostilidades ou desânimo, sabendo que a integridade moral ancorada no sacrifício de Cristo é invencível. Viva com coragem e coerência diária, amparando os princípios da justiça e da fidelidade independentemente das circunstâncias ao redor.'
  },
  {
    book: 'Apocalipse',
    chapter: 13,
    section_order: 1,
    section_title: 'As Bestas do Mar e da Terra: A Tirania Imperial e a Resiliência dos Santos',
    verse_range: '1-18',
    biblical_text: 'A emergência da besta que sobe do mar com sete cabeças, dez chifres e nomes de blasfêmia recebendo poder e autoridade do dragão; admiração dos habitantes da terra perante a cura de sua chaga mortal adorando o monstro e o dragão; blasfêmias contra Deus e Seu santuário com poder concedido sobre povos e línguas por quarenta e dois meses perseguindo os santos; axioma da paciência: se alguém for para o cativeiro para o cativeiro irá, aqui está a perseverança e a fé dos santos; o surgimento da besta da terra com dois chifres como cordeiro mas falando como dragão realizando sinais para seduzir os homens a erigirem imagem à primeira besta; imposição de controle econômico mediante uma marca sobre a mão direita ou fronte sem a qual ninguém pode comprar ou vender; e o discernimento da sabedoria calculando o número do homem: seiscentos e sessenta e seis.',
    exposition: 'O décimo terceiro capítulo desmascara a idolatria do poder político autocrático e a propaganda religiosa conivente que subordinam a consciência e o sustento econômico à tirania estatal. O autor convoca os fiéis à perseverança e à recusa intransigente de submeter seus princípios éticos à coerção de sistemas de exploração humana.',
    life_application: 'Não venda seus valores éticos, sua integridade ou sua consciência em troca de conveniências econômicas, aceitação social ou privilégios materiais. Tenha lucidez e firmeza para discernir ideologias opressoras disfarçadas de bem-estar, preservando a honestidade em todas as decisões.'
  },
  {
    book: 'Apocalipse',
    chapter: 14,
    section_order: 1,
    section_title: 'O Cordeiro no Monte Sião, as Três Mensagens Angélicas e a Ceifa Escatológica',
    verse_range: '1-20',
    biblical_text: 'A visão triunfante do Cordeiro em pé sobre o monte Sião cercado pelos cento e quarenta e quatro mil trazendo Seu nome e o nome de Seu Pai gravados na fronte entoando cântico novo perante o trono; descrição de sua pureza moral e fidelidade seguindo o Cordeiro aonde quer que vá como primícias para Deus; o voo de três anjos pelo céu: o primeiro com o evangelho eterno conclamando a temer a Deus e adorar o Criador, o segundo proclamando a queda da grande Babilônia que embriagou as nações, e o terceiro advertindo sobre as consequências da adoração à besta; a bem-aventurança dos mortos que morrem no Senhor descansando de seus labores; e a ceifa da terra com a foice afiada por Alguém semelhante a filho de homem e a vindima dos cachos da terra pisados no lagar da justiça divina.',
    exposition: 'Apocalipse 14 contrapõe a marca opressora da besta à identidade liberta dos redimidos consagrados à integridade. A proclamação do evangelho eterno convoca à restauração da adoração ao Criador perante o colapso dos impérios gananciosos, garantindo o repouso solene dos que viveram com justiça.',
    life_application: 'Dedique sua vida ao que constrói um legado de retidão e honestidade duradoura, sabendo que as ações praticadas por amor ao próximo não se perdem no tempo. Busque a serenidade interior e adore o Criador com suas atitudes cotidianas de cuidado e justiça.'
  },
  {
    book: 'Apocalipse',
    chapter: 15,
    section_order: 1,
    section_title: 'O Cântico de Moisés e do Cordeiro e os Sete Anjos das Últimas Pragas',
    verse_range: '1-8',
    biblical_text: 'Visão celestial de um grande e admirável sinal com sete anjos portando as sete últimas pragas nas quais se consuma a ira de Deus; a presença dos vitoriosos sobre a besta e sua imagem de pé junto ao mar de vidro misturado com fogo segurando harpas divinas; a celebração do cântico de Moisés servo de Deus e o cântico do Cordeiro exaltando as obras grandiosas e justas do Rei das nações; proclamação de que todas as nações virão e se prostrarão perante Ele ao se manifestarem Seus justos juízos; e a abertura do santuário do tabernáculo do testemunho no céu saindo os sete anjos vestidos de linho puro e cintas de ouro recebendo de um dos seres viventes taças douradas repletas da justiça de Deus.',
    exposition: 'O décimo quinto capítulo introduz o prelúdio litúrgico da libertação definitiva, ecoando o triunfo do Êxodo no cântico pascal do Cordeiro. O mar de vidro cristalino reflete a vitória da resiliência dos mártires, afirmando que a retidão moral divina orienta todas as decisões providenciais da história.',
    life_application: 'Mantenha a fé e a gratidão ativas mesmo em períodos de transição ou crise, recordando-se dos livramentos e vitórias conquistados com dignidade no passado. Encare o futuro com serenidade, sabendo que a verdade e a justiça sempre prevalecerão.'
  },
  {
    book: 'Apocalipse',
    chapter: 16,
    section_order: 1,
    section_title: 'O Derramamento das Sete Taças e o Julgamento das Estruturas Opressoras',
    verse_range: '1-21',
    biblical_text: 'A ordem emanada do santuário celestial para derramar as sete taças da ira sobre a terra: chagas malignas sobre os portadores da marca da besta, o mar transformado em sangue e as fontes de águas manchadas; aclamação do anjo das águas e do altar reconhecendo a justiça retributiva de Deus; o calor sufocante do sol castigando os homens sem que se arrependam; trevas sobre o trono da besta com homens mordendo a língua de dor; a secagem do grande rio Eufrates abrindo caminho aos reis do oriente e a convocação para o Armagedom; e o derramamento da sétima taça no ar com a proclamação solene Está feito, acompanhada de relâmpagos, terremoto convulsivo, a divisão da grande cidade em três partes e pedras de saraiva caindo do céu.',
    exposition: 'Apocalipse 16 retrata a implosão inevitável dos sistemas mundanos que se rebelam contra os princípios da vida e da dignidade humana. O colapso ecológico e institucional simbolizado nas taças expõe a fragilidade da soberba humana que recusa o arrependimento, culminando na consumação da justiça.',
    life_application: 'Pratique a autocrítica e acolha correções com prontidão e humildade, abandonando o orgulho obstinado que resiste em admitir erros. Reconheça as consequências reais de escolhas injustas e busque viver em equilíbrio e respeito com os semelhantes e a criação.'
  },
  {
    book: 'Apocalipse',
    chapter: 17,
    section_order: 1,
    section_title: 'O Mistério da Grande Babilônia Montada na Besta Escarlate',
    verse_range: '1-18',
    biblical_text: 'Visão no deserto da mulher vestida de púrpura e escarlate adornada com ouro, pedras preciosas e pérolas segurando na mão um cálice dourado repleto de abominações, trazendo na fronte a inscrição: Babilônia a grande, a mãe das prostituições e abominações da terra; constatação de que a mulher estava embriagada com o sangue dos santos e das testemunhas de Jesus gerando espanto em João; a explicação do anjo sobre o mistério da mulher e da besta de sete cabeças e dez chifres que era, não é e há de subir do abismo; o discernimento das sete montanhas e dos reis; a peleja vã dos dez reis contra o Cordeiro que os vencerá por ser o Senhor dos senhores e Rei dos reis com os chamados, eleitos e fiéis; e a predição da destruição da meretriz consumida pelos próprios poderes que a sustentavam.',
    exposition: 'O décimo sétimo capítulo desvela a natureza exploradora da Babilônia histórica e arquetípica, personificando a aliança entre o luxo predatório, a corrupção moral e a violência que ceifa a vida dos justos. O autor demonstra a autodestruição inerente ao mal, onde as estruturas opressoras devoram-se mutuamente perante o senhorio inabalável do Cordeiro.',
    life_application: 'Não se deixe deslumbrar pelo glamour superficial, pelo status e pelo luxo daqueles que constroem fortunas às custas da dignidade e do sofrimento do próximo. Permaneça leal aos valores da decência, do trabalho honesto e da retidão, sabendo que conquistas ilegítimas desmoronam por si mesmas.'
  },
  {
    book: 'Apocalipse',
    chapter: 18,
    section_order: 1,
    section_title: 'A Queda da Grande Babilônia e o Lamento dos Mercadores da Terra',
    verse_range: '1-24',
    biblical_text: 'Descida do anjo de grande autoridade iluminando a terra com sua glória clamando com voz potente: Caiu, caiu a grande Babilônia tornando-se morada de demônios; apelo solene de Deus: Sai dela povo meu para que não sejas participante dos seus pecados e não incorras nas suas pragas; retribuição à sua presunção orgulhosa que asseverava: Estou sentada como rainha e não verei pranto; o lamento dos reis e dos mercadores da terra diante da cessação do comércio de suas mercadorias suntuosas e de almas humanas; o silenciamento absoluto de músicos, artífices, moinhos e lâmpadas; e o arremesso ao mar da grande pedra de moinho por um anjo forte simbolizando a aniquilação violenta e definitiva da cidade opressora em quem se achou o sangue dos profetas e dos santos.',
    exposition: 'Apocalipse 18 entoa o réquiem profético contra a tirania da acumulação econômica injusta que mercantiliza até a vida humana. O imperativo de retirada moral convoca os fiéis ao desapego da cumplicidade com sistemas gananciosos, assegurando que a opressão e o silenciamento dos inocentes não escaparão da justiça da história.',
    life_application: 'Conduza todas as suas atividades profissionais, financeiras e pessoais com estrita retidão e ética, sem explorar a vulnerabilidade de terceiros nem ceder à ambição desenfreada. Cultive uma vida simples e solidária, investindo em relacionamentos e valores nobres que perduram.'
  },
  {
    book: 'Apocalipse',
    chapter: 19,
    section_order: 1,
    section_title: 'O Jubiloso Aleluia, as Bodas do Cordeiro e o Cavaleiro Fiel e Verdadeiro',
    verse_range: '1-21',
    biblical_text: 'O eco de grandes vozes no céu proclamando Aleluia pela salvação, glória e poder demonstrados no justo juízo divino; a adoração dos vinte e quatro anciãos e dos quatro seres viventes; a celebração jubilosas das bodas do Cordeiro cuja noiva se preparou vestindo linho finíssimo, resplandecente e puro que são as ações justas dos santos; a ordem para registrar: Bem-aventurados os convidados para o banquete nupcial do Cordeiro; a visão dos céus abertos e do Cavaleiro montado num cavalo branco chamado Fiel e Verdadeiro que julga e batalha com justiça, tendo olhos como chama de fogo, manto salpicado de sangue e o nome Verbo de Deus, seguido pelos exércitos celestiais; a inscrição em Seu manto e coxa: Rei dos reis e Senhor dos senhores; e o desfecho da batalha com a prisão da besta e do falso profeta lançados no lago de fogo e a aniquilação dos opositores pela espada de Sua boca.',
    exposition: 'O décimo nono capítulo celebra o triunfo definitivo da fidelidade e do amor na ceia de reconciliação das bodas messiânicas. O Cristo guerreiro vence não por métodos de tirania ou crueldade terrena, mas pelo poder irrefutável de Sua verdade e justiça encarnadas, vindicando os mártires e inaugurando a vitória moral final sobre todo engano e violência.',
    life_application: 'Alegre-se na esperança da vitória final do bem e da retidão, mantendo sua vida adornada por ações generosas, honestas e justas. Confie na autoridade soberana da verdade, combatendo o desânimo e servindo com lealdade nos compromissos que você assumiu.'
  },
  {
    book: 'Apocalipse',
    chapter: 20,
    section_order: 1,
    section_title: 'O Reinado dos Santos, o Fim do Maligno e o Juízo do Grande Trono Branco',
    verse_range: '1-15',
    biblical_text: 'A descida do anjo com a chave do abismo e uma grande corrente prendendo o dragão, a antiga serpente que é o diabo e satanás, por mil anos; a primeira ressurreição dos que foram martirizados pelo testemunho de Jesus e que não adoraram a besta reinando com Cristo; a libertação temporária do adversário enganando as nações nos quatro cantos da terra, Gogue e Magogue, cercando o arraial dos santos antes de ser consumido pelo fogo do céu e lançado no lago de fogo e enxofre para sempre; a visão do grande trono branco dAquele de cuja presença fugiram a terra e o céu sem lugar para eles; o julgamento de todos os mortos, pequenos e grandes, diante dos livros abertos e do livro da vida, julgados cada um segundo suas obras; e o lançamento da morte e do hades no lago de fogo que é a segunda morte com todo aquele que não foi achado inscrito no livro da vida.',
    exposition: 'Apocalipse 20 descreve a superação ontológica do mal e a soberania universal da justiça perante o trono de Deus. A participação dos santos no reinado de Cristo confirma a recompensa da perseverança moral, enquanto o julgamento final baseado nas obras elimina a impunidade histórica e extingue para sempre o império da morte.',
    life_application: 'Viva com responsabilidade e consciência serena sabendo que cada atitude, palavra e escolha sua tem significado moral perante Deus e a história. Pratique o bem com fidelidade diária, sabendo que as dificuldades presentes não têm o poder de apagar a herança eterna dos justos.'
  },
  {
    book: 'Apocalipse',
    chapter: 21,
    section_order: 1,
    section_title: 'O Novo Céu e a Nova Terra, a Nova Jerusalém e o Fim de Todo Pranto',
    verse_range: '1-27',
    biblical_text: 'Visão de um novo céu e uma nova terra pois o primeiro céu e a primeira terra passaram e o mar já não existe; a descida da cidade santa, a Nova Jerusalém, de Deus vinda do céu adornada como noiva ataviada para o seu esposo; a voz potente do trono proclamando: Eis o tabernáculo de Deus com os homens onde Ele habitará com eles e eles serão Seu povo e Deus mesmo estará com eles; o consolo supremo: Ele enxugará dos olhos toda lágrima e a morte já não existirá, nem haverá mais luto, nem pranto, nem dor porque as primeiras coisas passaram; a declaração dAquele que está assentado no trono: Eis que faço novas todas as coisas; a água gratuita da fonte da vida para quem tiver sede e a herança para o vencedor; a descrição deslumbrante da Nova Jerusalém com doze portas guardadas por anjos com nomes das tribos de Israel e doze fundamentos com nomes dos apóstolos do Cordeiro; suas muralhas de jaspe, cidade de ouro puro como vidro límpido e fundamentos de pedras preciosas; a ausência de templo por serem o Senhor Deus Todo-Poderoso e o Cordeiro o seu santuário; a iluminação perene da glória de Deus sem necessidade de sol ou lua; e as portas abertas continuamente acolhendo a honra das nações sem que nada impuro jamais adentre.',
    exposition: 'O vigésimo primeiro capítulo descortina a utopia bíblica concretizada na comunhão irrestrita entre o Criador e a humanidade reconciliada. O projeto salvífico não culmina em fuga etérea, mas na renovação integral do cosmos onde o sofrimento, o luto e a dor são erradicados para sempre na cidade luminosa da solidariedade e da paz.',
    life_application: 'Alimente diariamente a esperança viva na restauração de todas as coisas, agindo no presente como reflexo dessa cidade de paz, justiça e acolhimento. Console com empatia e carinho as pessoas que sofrem ao seu redor, trabalhando ativamente para diminuir as dores e lágrimas dos semelhantes.'
  },
  {
    book: 'Apocalipse',
    chapter: 22,
    section_order: 1,
    section_title: 'O Rio da Vida, a Esperança da Volta de Cristo e o Selo Eterno do Cânon',
    verse_range: '1-21',
    biblical_text: 'A visão do rio de água da vida límpido como cristal manando do trono de Deus e do Cordeiro fluindo pelo meio da praça da cidade; a árvore da vida em ambas as margens produzindo doze frutos por ano e cujas folhas servem para a cura das nações; a declaração de que nunca mais haverá maldição alguma estando na cidade o trono de Deus e do Cordeiro cujos servos O servirão contemplando Sua face com Seu nome nas frontes; o fim da noite sem necessidade de lâmpada ou sol pois o Senhor Deus os iluminará reinando pelos séculos dos séculos; a afirmação de que estas palavras são fiéis e verdadeiras enviadas pelo Deus dos espíritos dos profetas; a bem-aventurança dos que guardam as palavras proféticas deste livro; a repreensão ao ato de prostrar-se perante o anjo exigindo adoração somente a Deus; a advertência de que a vinda do Senhor é iminente trazendo a recompensa para retribuir a cada um segundo suas obras; a proclamação de Cristo: Eu sou o Alfa e o Ômega, o primeiro e o último, o princípio e o fim; a bênção dos que lavam suas vestes para terem direito à árvore da vida e entrarem pelas portas na cidade; a identificação de Jesus como a raiz e a geração de Davi, a brilhante estrela da manhã; o convite do Espírito e da noiva dizendo Vem a quem ouve e tem sede para tomar de graça da água da vida; a advertência solene contra alterar ou subtrair as palavras deste livro profético; a promessa final: Certamente venho em breve, com a resposta orante da Igreja: Amém, vem Senhor Jesus; e a bênção de encerramento do cânon: A graça de nosso Senhor Jesus Cristo seja com todos. Amém.',
    exposition: 'O encerramento majestoso do Apocalipse e de todas as Escrituras Sagradas reconduz o ser humano ao paraíso restaurado da comunhão ininterrupta com o Criador. O rio e a árvore da vida representam a vitalidade e a cura definitiva das divisões da história humana; a bênção final da graça de Jesus sela a revelação bíblica não como encerramento de biblioteca morta, mas como convite dinâmico e esperançoso à comunhão eterna com Deus.',
    life_application: 'Viva cada dia com a dignidade, a integridade e o amor de quem aguarda a consumação plena da vida e da justiça com alegria e esperança. Seja fonte de reconciliação, paz e acolhimento para as pessoas com quem você convive, guardando no coração a certeza de que o amor e a graça de Deus são eternos.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'apocalipse' OR book = 'Apocalipse') AND chapter = ?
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
    console.log(`✓ Apocalipse ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 12 a 22 de Apocalipse...');
seed();
console.log('Livro do Apocalipse e todo o Cânon Bíblico selados integralmente com sucesso!');
