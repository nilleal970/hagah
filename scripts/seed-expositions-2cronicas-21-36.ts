import Database from 'better-sqlite3';
import path from 'path';

// 1. Conexão com o banco de dados SQLite
const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

interface ExpositionSection {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const sections: ExpositionSection[] = [
  {
    book: '2 Crônicas',
    chapter: 21,
    section_order: 1,
    section_title: 'O Fratricídio de Jeorão, a Carta de Elias e o Fim Trágico sem Deixar Saudades',
    verse_range: '1-20',
    biblical_text: 'Jeorão assume o trono de Judá e assassina todos os seus irmãos; casa-se com a filha de Acabe e desvia o povo para a idolatria; recebe uma carta de repreensão póstuma do profeta Elias anunciando praga severa sobre sua família e uma enfermidade incurável nas entranhas; os filisteus e árabes saqueiam o palácio e levam seus filhos; morre em dores atrozes e parte sem deixar saudades, sem honras fúnebres reais.',
    exposition: 'A contaminação espiritual introduzida pela dinastia de Acabe corrompe o trono davídico com violência e paganismo. O cronista registra uma das conclusões biográficas mais trágicas e contundentes de toda a Escritura: partir desta vida sem deixar saudades representa a falência moral absoluta de quem governou pelo terror e desprezou o amor e o temor ao Senhor.',
    life_application: 'Zele pelo legado que você constrói a cada dia. O verdadeiro valor de uma vida não se mede pela imposição de poder ou acúmulo de bens, mas pelas marcas de integridade, bondade e amor deixadas na memória dos semelhantes.',
  },
  {
    book: '2 Crônicas',
    chapter: 22,
    section_order: 1,
    section_title: 'O Conselho Mortal de Atalia, a Queda de Acazias e o Resgate Fiel de Josebate',
    verse_range: '1-12',
    biblical_text: 'Acazias reina um ano influenciado pelos maus conselhos de sua mãe Atalia, aliando-se a Jorão de Israel; é ferido por Jeú na execução do juízo contra a casa de Acabe; ao ver o filho morto, Atalia levanta-se para exterminar toda a descendência real de Judá; Josebate, filha do rei e esposa do sacerdote Joiada, resgata o bebê Joás do meio dos príncipes executados, escondendo-o na Casa de Deus por seis anos.',
    exposition: 'O plano messiânico da aliança davídica esteve por um fio humano diante do furor sanguinário de uma tirana usurpadora. A bravura e discernimento de Josebate em conjunto com a liderança do sumo sacerdote preservaram a linhagem de Judá, evidenciando que Deus suscita guardiões corajosos e anônimos para proteger a Sua promessa nas horas mais sombrias.',
    life_application: 'Seja um protetor da vida, da fé e dos valores da família contra influências destrutivas. Tenha coragem para acolher, cuidar e guardar os propósitos que Deus confiou às suas mãos, mesmo sob forte pressão ambiental.',
  },
  {
    book: '2 Crônicas',
    chapter: 23,
    section_order: 1,
    section_title: 'A Coragem Sacerdotal de Joiada, a Coroação de Joás e a Derrubada da Idolatria',
    verse_range: '1-21',
    biblical_text: 'No sétimo ano, Joiada faz aliança com os capitães, posiciona guardas armados nos átrios do Templo e apresenta o jovem príncipe Joás, ungindo-o rei com o diadema e o testemunho sob aplausos e toques de trombetas; Atalia rasga as vestes gritando traição e é executada; Joiada celebra um pacto solene entre o Senhor, o rei e o povo para serem o povo de Deus, demolindo o templo de Baal.',
    exposition: 'A restauração da monarquia legítima é liderada pelo sumo sacerdote como um ato litúrgico de fidelidade à aliança. O cronista destaca a entrega do Livro do Testemunho ao jovem rei na coroação, reafirmando que nenhum governante está acima da Lei de Deus e que a libertação política verdadeira exige a purificação imediata do ambiente idolátrico.',
    life_application: 'Coloque a Palavra de Deus como guia central de todas as suas decisões e compromissos. Onde a verdade e a retidão são restabelecidas com determinação, o engano e a opressão perdem a força.',
  },
  {
    book: '2 Crônicas',
    chapter: 24,
    section_order: 1,
    section_title: 'O Cofre das Ofertas para a Restauração do Templo e a Apostasia Trágica de Joás',
    verse_range: '1-27',
    biblical_text: 'Joás governa retamente enquanto Joiada vive; institui o cofre de ofertas junto à porta do Templo para custear com transparência a reforma da Casa abandonada pelos idólatras; após a morte de Joiada, os príncipes lisonjeiam o rei, que abandona o Senhor e ordena o apedrejamento do profeta Zacarias, filho de Joiada, no pátio sagrado; o exército sírio vence com poucos homens e os próprios servos conspiram contra Joás no seu leito.',
    exposition: 'A vida de Joás expõe o perigo espiritual da piedade de segunda mão: sua fidelidade dependia inteiramente da tutela de Joiada, ruindo imediatamente após a partida do mentor. O assassinato ingrato do filho do homem que salvou sua vida é a mais dura demonstração de insensibilidade moral, atraindo rápida disciplina militar e morte desonrada.',
    life_application: 'Desenvolva uma fé autêntica, própria e enraizada no Senhor, e não apenas apoiada na espiritualidade de terceiros. Nunca pague o bem com a ingratidão nem se deixe seduzir por elogios fáceis que afastam você dos princípios da verdade.',
  },
  {
    book: '2 Crônicas',
    chapter: 25,
    section_order: 1,
    section_title: 'O Coração Inconstante de Amazias, a Demissão dos Mercenários e a Parábola do Cardo',
    verse_range: '1-28',
    biblical_text: 'Amazias reina fazendo o que era reto, mas não com coração íntegro; contrata cem mil mercenários do Norte, mas os despede com perdas financeiras após o homem de Deus advertir que Deus não estava com Israel; derrota Edom no vale do Sal, porém traz os ídolos edomitas adorando-os; desafia com soberba o rei de Israel, que responde com a fábula do cardo esmagado; Amazias é humilhado, parte do muro de Jerusalém é rompida e morre vítima de conspiração.',
    exposition: 'A descrição do cronista (\'não com coração íntegro\') diagnostica a inconstância da obediência parcial. Embora Amazias tenha demonstrado fé inicial ao abrir mão dos mercenários estrangeiros confiando na suficiência divina, seu coração sucumbiu à vaidade bélica e à insensatez teológica de adorar deuses derrotados de um povo que ele próprio vencera.',
    life_application: 'Sirva a Deus com inteireza de coração, sem reservas e sem concessões. Não permita que o orgulho decorrente de vitórias pontuais crie falsas ilusões de invulnerabilidade e conduza sua mente a armadilhas sutis.',
  },
  {
    book: '2 Crônicas',
    chapter: 26,
    section_order: 1,
    section_title: 'As Invenções Militares de Uzias e a Lepra da Presunção Sacerdotal',
    verse_range: '1-23',
    biblical_text: 'Uzias assume aos dezesseis anos e prospera enquanto busca a Deus orientado pelo profeta Zacarias; constrói torres, cava poços, adestra um exército formidável e equipa as muralhas com engenhos inventados por peritos para lançar flechas e pedras; \'havendo-se fortificado, exaltou-se o seu coração para a sua ruína\': invade o Templo para queimar incenso; oitenta sacerdotes o resistem e a lepra brota em sua testa no altar, terminando isolado até a morte.',
    exposition: 'A ascensão brilhante e o declínio amargo de Uzias ilustram com precisão trágica a armadilha do sucesso material e tecnológico desprovido de vigilância espiritual. O pecado da usurpação da função sacerdotal revelou arrogância inaceitável: a prosperidade dada por Deus foi pervertida em presunção contra os limites sagrados estabelecidos pelo próprio Criador.',
    life_application: 'Mantenha a sobriedade e o temor no ápice do seu crescimento profissional ou pessoal. Jamais ultrapasse fronteiras éticas ou mandamentos sagrados movido pela falsa ideia de que competências técnicas concedem imunidade moral.',
  },
  {
    book: '2 Crônicas',
    chapter: 27,
    section_order: 1,
    section_title: 'A Retidão Constante de Jotão e a Força Edificada diante do Senhor',
    verse_range: '1-9',
    biblical_text: 'Jotão reina com retidão sem repetir o erro presunçoso do pai Uzias de violar o santuário; edifica a porta superior da Casa do Senhor, constrói muros e cidades fortificadas nos montes e bosques; vence os amonitas recebendo pesado tributo anual de prata, trigo e cevada; o texto sagrado resume seu êxito com a máxima: \'Tornou-se Jotão forte, porque preparou os seus caminhos diante do Senhor seu Deus\'.',
    exposition: 'Jotão destaca-se como um dos raros reis de Judá cuja biografia não registra nenhum tropeço de apostasia tardia. A teologia do versículo 6 define a verdadeira força espiritual: ela não é improvisada em momentos de aflição, mas construída progressivamente por meio de uma conduta consciente, ordenada e disciplinada diante de Deus.',
    life_application: 'Ordene seus hábitos, práticas diárias e prioridades conforme a vontade do Senhor. A constância na prática do bem e a disciplina ética silenciosa constroem uma força interior duradoura e inabalável.',
  },
  {
    book: '2 Crônicas',
    chapter: 28,
    section_order: 1,
    section_title: 'A Devassidão Extrema de Acaz, o Protesto de Odede e a Humilhação de Judá',
    verse_range: '1-27',
    biblical_text: 'Acaz queima incenso no vale de Ben-Hinom e sacrifica os próprios filhos no fogo; é entregue aos reis da Síria e de Israel com pesadas perdas humanas; o profeta Odede confronta com autoridade o exército do Norte em Samaria, impedindo a escravização dos irmãos prisioneiros de Judá, que são alimentados, vestidos e libertados com compaixão; Acaz busca socorro na Assíria, mas é apenas oprimido, despojando o Templo e sacrificando aos deuses de Damasco.',
    exposition: 'O reinado de Acaz representa a decadência mais corrosiva de Judá até então: a recusa em converter-se mesmo sob disciplina severa. O contraste luminoso é a intervenção de Odede, cuja repreensão profética despertou a compaixão em líderes do Norte, provando que o temor a Deus pode suscitar atos sublimes de misericórdia mesmo entre adversários históricos.',
    life_application: 'Não se endureça perante as adversidades ou correções da jornada. Quando tudo parecer desmoronar, volte-se para o Senhor em arrependimento e clame por graça, evitando buscar refúgio em soluções vazias que apenas aumentam a aflição.',
  },
  {
    book: '2 Crônicas',
    chapter: 29,
    section_order: 1,
    section_title: 'O Avivamento de Ezequias: A Purificação do Templo e o Cântico do Senhor Restaurado',
    verse_range: '1-36',
    biblical_text: 'No primeiro mês do seu reinado, Ezequias reabre as portas da Casa do Senhor que haviam sido fechadas e convoca levitas e sacerdotes para se santificarem; limpam os entulhos e imundícies sagradas em dezesseis dias jogando tudo no ribeiro de Cedrom; oferecem ofertas pelo pecado por todo o reino; reordenam os músicos com harpas e címbalos segundo o mandamento de Davi: \'Quando começou o holocausto, começou também o cântico do Senhor\'; o povo oferta com abundante júbilo.',
    exposition: 'A primeira iniciativa de Ezequias não foi militar ou fazendária, mas de restauração litúrgica emergencial: reabrir as portas da comunhão com Deus. O restabelecimento da orquestra e dos coros proféticos devolveu à nação o \'cântico do Senhor\', ensinando que a verdadeira renovação social e nacional principia na purificação humilde do culto sagrado.',
    life_application: 'Abra as portas da comunhão com Deus e retire do seu coração qualquer entulho de desânimo, queixa ou amargura. Restaure o louvor sincero na sua rotina diária e experimente o refrigério e a alegria que procedem da presença do Pai.',
  },
  {
    book: '2 Crônicas',
    chapter: 30,
    section_order: 1,
    section_title: 'A Grande Páscoa da Unidade: Cartas ao Norte, Graça aos Humildes e Regozijo em Jerusalém',
    verse_range: '1-27',
    biblical_text: 'Ezequias envia mensageiros por todo o Israel de Berseba até Dã convocando a todos para celebrarem a Páscoa em Jerusalém; muitos zombam dos correios, mas homens de Aser, Manassés e Zebulom humilham-se e vêm; multidão come a Páscoa sem haver cumprido todo o ritual de purificação e Ezequias intercede: \'O Senhor, que é bom, perdoe todo aquele que dispôs o coração para buscar a Deus\'; o Senhor ouve e sara o povo; celebram com tamanha alegria que estendem a festa por mais sete dias.',
    exposition: 'O capítulo 30 é o ápice da graça pactual em Crônicas: a celebração eucarística ultrapassa o formalismo litúrgico estrito quando o coração está sinceramente voltado para o arrependimento. A intercessão compassiva de Ezequias revela a primazia da misericórdia sobre a casuística ritual, unindo remanescentes do Norte e do Sul em júbilo sem precedentes desde Salomão.',
    life_application: 'Não permita que formalismos rígidos sufoquem a essência do amor, da comunhão e da misericórdia. Acolha com graça e coração generoso aqueles que desejam sinceramente retornar aos caminhos da paz e da adoração a Deus.',
  },
  {
    book: '2 Crônicas',
    chapter: 31,
    section_order: 1,
    section_title: 'A Extirpação da Idolatria, a Fartura dos Dízimos e a Fidelidade Integral de Ezequias',
    verse_range: '1-21',
    biblical_text: 'Após a grande festa, o povo despedaça colunas e postes sagrados em Judá, Efraim e Manassés; Ezequias restabelece os turnos sacerdotais e exorta à entrega das primícias e dos dízimos da Lei; a congregação contribui com tamanha abundância que se formam montões imensos nos pátios, alimentando os ministros e suas famílias nas cidades levíticas; o cronista encerra: \'Em toda a obra que começou no serviço da Casa de Deus, fê-lo de todo o seu coração e prosperou\'.',
    exposition: 'O verdadeiro avivamento não se esgota em manifestações emocionais momentâneas, mas desdobra-se em responsabilidade comunitária e generosidade material concreta. A abundância dos depósitos atesta a saúde espiritual do povo, que sustentou com honra aqueles dedicados à instrução e ao culto diário.',
    life_application: 'Pratique a generosidade com fidelidade, alegria e compromisso tangível. O amparo às causas corretas e o investimento voluntário na obra de Deus refletem a saúde e a sinceridade da sua devoção interior.',
  },
  {
    book: '2 Crônicas',
    chapter: 32,
    section_order: 1,
    section_title: 'A Invasão de Senaqueribe, a Oração de Ezequias e Isaías e o Livramento Glorioso',
    verse_range: '1-33',
    biblical_text: 'Senaqueribe cerca as cidades de Judá; Ezequias tampa as fontes de água fora da cidade, repara as muralhas e exorta o povo: \'Conosco está o Senhor nosso Deus para nos ajudar e pelejar nossas batalhas; e o povo descansou nas palavras do rei\'; cartas blasfemas tentam incutir pânico; Ezequias e o profeta Isaías clamam aos céus; o Senhor envia um anjo que aniquila todos os líderes e guerreiros do arraial assírio; Senaqueribe retira-se envergonhado e é assassinado em seu templo pagão.',
    exposition: 'O relato sintetiza a vitória da confiança firme sobre as intimidações do poder terreno opressor. A expressão \'o povo descansou nas palavras do rei\' destaca o papel do líder piedoso que serve como âncora de serenidade e fé coletiva nas estações de máxima tempestade, vendo Deus vindicar Sua santidade com livramento irrefutável.',
    life_application: 'Diante de pressões desmedidas, ameaças ou notícias desanimadoras, ancore a sua mente nas promessas do Todo-Poderoso. Clame em oração sincera e confie que o socorro de Deus é sempre maior e mais eficaz do que qualquer adversidade.',
  },
  {
    book: '2 Crônicas',
    chapter: 33,
    section_order: 1,
    section_title: 'O Fundo do Poço de Manassés: As Abominações, a Humilhação no Cativeiro e a Restauração pela Graça',
    verse_range: '1-25',
    biblical_text: 'Manassés governa cinquenta e cinco anos reconstruindo a idolatria e sacrificando filhos no vale; desconsidera as advertências divinas e é levado cativo com ganchos e cadeias de bronze para a Babilônia; em profunda angústia, humilha-se grandemente perante o Deus de seus pais e ora; Deus ouve sua súplica e o restitui ao trono em Jerusalém, levando Manassés a reconhecer que o Senhor é Deus; remove os ídolos e restaura o altar; seu filho Amom repete os erros sem jamais se arrepender.',
    exposition: 'A singularidade teológica das Crônicas resplandece no relato da conversão de Manassés (ausente no livro de Reis). O maior apóstata da história monárquica de Judá torna-se o monumento supremo da graça incondicional: não existe profundidade de culpa ou abismo de pecado do qual a misericórdia de Deus não possa resgatar uma alma que se humilha com dor sincera.',
    life_application: 'Nunca considere ninguém — inclusive você mesmo — além do alcance do perdão e da redenção de Deus. Mesmo após falhas graves e dolorosas, humilhe-se sinceramente perante o Senhor, pois Ele é rico em perdoar e restaurar a vida.',
  },
  {
    book: '2 Crônicas',
    chapter: 34,
    section_order: 1,
    section_title: 'O Zelo Juvenil de Josias, o Achado do Rolo da Lei e o Temor Reverente perante as Escrituras',
    verse_range: '1-33',
    biblical_text: 'Aos dezesseis anos Josias começa a buscar a Deus e aos vinte purifica a nação da idolatria; durante a restauração do Templo, o sumo sacerdote Hilquias encontra o Livro da Lei do Senhor dada por Moisés; ao ouvir a leitura de suas palavras, o rei rasga suas vestes em sinal de luto e temor; envia delegação à profetisa Hulda, que confirma o juízo sobre a nação, mas assegura paz a Josias pela ternura humilde do seu coração; o rei reúne a congregação e renova a aliança.',
    exposition: 'O avivamento da juventude de Josias nasce da busca pessoal pelo Senhor e alcança maturidade com a redescoberta da Palavra escrita. O coração enternecido que chora e se humilha ao escutar as Escrituras é apresentado como o modelo de sensibilidade espiritual que atrai a bênção e adia decretos punitivos.',
    life_application: 'Mantenha o seu coração sensível e maleável à voz de Deus revelada nas Escrituras Sagradas. Não trate a Palavra com indiferença ou rotina fria; responda aos seus ensinamentos com prontidão, humildade e obediência prática.',
  },
  {
    book: '2 Crônicas',
    chapter: 35,
    section_order: 1,
    section_title: 'A Páscoa Incomparável de Josias e o Luto Nacional pela Queda em Megido',
    verse_range: '1-27',
    biblical_text: 'Josias celebra a mais grandiosa e ordenada Páscoa em Jerusalém desde os dias do profeta Samuel, doando trinta mil cordeiros e três mil bois do seu próprio rebanho para suprir o povo; os sacerdotes e cantores desempenham suas funções com sublime excelência litúrgica; tempos depois, o rei sai imprudentemente ao encontro de Faraó-Neco em Megido ignorando as palavras que procediam da boca de Deus por meio do soberano estrangeiro; é ferido mortalmente por flechas e todo o Judá, com o profeta Jeremias, pranteia a sua partida com elegias.',
    exposition: 'O capítulo une a maior celebração pascal da história monárquica ao desfecho melancólico da morte prematura de Josias. A advertência ignorada na mensagem do faraó demonstra que a soberania de Deus pode comunicar juízos e direcionamentos até mesmo por intermédio de agentes não convencionais, alertando até os líderes mais piedosos contra o perigo da presunção beligerante.',
    life_application: 'Exerça discernimento contínuo e prudência espiritual em cada passo ou embate que travar. Nem todas as batalhas que surgem no horizonte são suas para lutar; ouça a voz da prudência e guarde a sua vida em paz.',
  },
  {
    book: '2 Crônicas',
    chapter: 36,
    section_order: 1,
    section_title: 'A Espiral dos Últimos Monarcas, o Incêndio do Templo, o Repouso da Terra e o Decreto Restaurador de Ciro',
    verse_range: '1-23',
    biblical_text: 'Os reinados trágicos de Jeoacaz, Jeoiaquim, Joaquim e Zedequias acumulam desobediência e zombam dos profetas até que a ira de Deus não tem mais remédio; os caldeus incendeiam a Casa do Senhor, derribam as muralhas de Jerusalém, saqueiam os vasos sagrados e levam os sobreviventes para o exílio na Babilônia até que a terra cumpra seus setenta anos de sábados; no primeiro ano de Ciro, rei da Pérsia, cumpre-se a profecia de Jeremias com o decreto solene proclamando a reconstrução do Templo e o retorno dos repatriados.',
    exposition: 'O encerramento de 2 Crônicas e de todo o cânon hebraico (onde Crônicas ocupa a última posição) culmina não na ruína do exílio, mas na aurora da esperança. O cumprimento exato dos setenta anos sabáticos da terra e o decreto providencial de um soberano persa atestam que os impérios mundiais movem-se sob o comando soberano de Javé para cumprir a redenção perpétua de Seu povo.',
    life_application: 'Mesmo perante perdas materiais, colapsos institucionais e períodos de aparente silêncio ou disciplina, as promessas de Deus jamais falham. Confie na fidelidade dAquele que governa a história e abre portas soberanas de restauração para a sua vida.',
  },
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (book = '2 Crônicas' OR book = '2 Crónicas') AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '2 Crônicas'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '2 Crônicas' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 2 Crônicas 21 a 36 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 2 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
