import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const jeremias49_52Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 49,
    section_order: 1,
    section_title: 'Os Oráculos de Amom, Edom, Damasco, Quedar e Elão: A Queda das Fortalezas e a Quebra do Arco',
    verse_range: '1-39',
    biblical_text: 'Sentenças sucessivas contra as potências regionais: Amom é confrontado por herdar ilegalmente as cidades de Gade, anunciando que seu deus Malcom marchará para o exílio com seus sacerdotes e príncipes, mas com promessa de restauração futura; Edom é desmascarado pela soberba que o fazia morar nas fendas das penhas e construir ninho no alto como a águia, de onde o Senhor o derrubará, tornando Bozra montão de ruínas desoladas perpétuas; Damasco desmaia de pavor diante de notícias funestas perdendo suas cidades famosas; os nômades de Quedar e os reinos de Hazor são despojados de suas tendas, camelos e rebanhos sob gritos de pavor ao redor; encerra com a quebra do arco e da força bélica de Elão perante os quatro ventos celestes, concluindo com o compromisso divino de mudar a sorte de Elão nos últimos dias.',
    exposition: 'Jeremias 49 percorre a periferia geopolítica do Levante demonstrando que nenhum centro militar ou santuário tribal escapa à jurisdição ética do Senhor dos Exércitos. A demolição da altivez de Edom nas fendas das rochas desfaz a ilusão da invulnerabilidade geográfica, enquanto as promessas de retorno concedidas a Amom e Elão reiteram o horizonte universal da graça profética.',
    life_application: 'Não confie em defesas materiais, vantagens geográficas ou posições de privilégio para escapar às exigências da integridade e da humildade. Viva com reverência perante Deus, sabendo que a verdadeira segurança decorre do alinhamento moral com a Sua justiça.'
  },
  {
    book: 'Jeremias',
    chapter: 50,
    section_order: 1,
    section_title: 'A Sentença contra a Babilônia e o Martelo Quebrado: A Aliança Perpétua e o Rebanho Resgatado',
    verse_range: '1-46',
    biblical_text: 'Proclamação solene entre as nações sobre a queda da Babilônia, cujos deuses Bel e Merodaque são envergonhados e despedaçados; uma nação do norte sobe contra ela tornando sua terra em deserto; naquele tempo os filhos de Israel e os de Judá virão chorando juntos em busca do Senhor, indagando o caminho de Sião para firmarem uma aliança perpétua que jamais será esquecida; o povo de Deus fora conduzido como ovelhas perdidas desgarradas nos montes sem pastores; o Senhor declara que o martelo de toda a terra foi quebrado e despedaçado pela sua audácia contra o Santo de Israel; convoca os flecheiros contra a Babilônia para pagar-lhe segundo as suas obras violentas; o Redentor de Israel é forte, o Senhor dos Exércitos é o Seu nome, que pleiteará com eficácia a causa do Seu povo para dar descanso à terra e estremecer os moradores da Caldeia perante o avanço irresistível dos exércitos vindos do norte.',
    exposition: 'O capítulo 50 abre a grande apoteose do livro diagnosticando o colapso do maior império da época. A Babilônia, outrora usada como \'martelo\' providencial contra as nações, é agora submetida ao tribunal divino por sua crueldade predatória e soberba idolátrica; o julgamento imperial opera como o motor histórico que desencadeia o retorno penitente de Israel para selar a aliança perpétua da graça.',
    life_application: 'Reconheça que nenhum poder autoritário ou sistema opressor é eterno perante a justiça soberana de Deus. Alimente no coração o desejo sincero de reconciliação e obediência à verdade, confiando plenamente no Redentor forte que cuida dos Seus filhos.'
  },
  {
    book: 'Jeremias',
    chapter: 51,
    section_order: 1,
    section_title: 'A Taça de Ouro Caída e a Pedra no Eufrates: O Julgamento da Babilônia e o Fim das Palavras do Profeta',
    verse_range: '1-64',
    biblical_text: 'O Senhor suscita um vento destruidor contra a Babilônia e envia padejadores que esvaziam a terra; a Babilônia fora uma taça de ouro na mão do Senhor com a qual embriagara a terra inteira, mas caiu e quebrou-se repentinamente; convoca os fiéis a fugirem do meio dela para salvarem a própria vida perante a vingança do Senhor pelo Seu templo; exalta o Criador que estabeleceu o mundo com Sua sabedoria e estendeu os céus pelo Seu discernimento, perante quem os deuses de metal fundido são vaidade e obra de enganos; o Senhor declara que a Babilônia fora Seu machado de batalha, mas agora se tornará monte queimado e desolação perpétua; Jeremias escreve em um rolo todas as calamidades que viriam sobre a cidade e entrega-o a Seraías, quando este viajava à Babilônia com o rei Zedequias; ordena que, após ler o documento em voz alta na metrópole, amarre nele uma pedra e o lance no meio do rio Eufrates, proclamando: \'Assim afundará a Babilônia e não se levantará do mal que trarei sobre ela\'; o texto conclui solenemente: \'Até aqui as palavras de Jeremias\'.',
    exposition: 'Jeremias 51 encerra a voz oracular canônica do profeta com um dos atos simbólicos mais contundentes de toda a Escritura. O rolo afundado com a pedra nas profundezas do Eufrates materializa o sepultamento hidrológico e irreversível da superpotência opressora, afirmando a supremacia absoluta da soberania criadora de Deus sobre todos os impérios do mundo e demarcando a conclusão formal da mensagem de Jeremias.',
    life_application: 'Não se deixe seduzir pelos atrativos passageiros de ambientes éticos corrompidos nem tema a aparente invencibilidade da maldade. Firme sua vida nos princípios indestrutíveis da justiça de Deus, descansando na certeza de que toda soberba opressora afundará perante a retidão do Senhor.'
  },
  {
    book: 'Jeremias',
    chapter: 52,
    section_order: 1,
    section_title: 'O Apêndice Histórico da Destruição de Jerusalém: A Pilhagem do Templo e a Exaltação de Joaquim na Babilônia',
    verse_range: '1-34',
    biblical_text: 'Registro histórico e cronológico detalhado do reinado e da rebelião de Zedequias; após longo cerco que provocou fome desesperadora, a cidade é invadida no décimo primeiro ano; Zedequias é capturado perto de Jericó e levado a Ribla, onde tem seus filhos mortos diante de si, seus olhos arrancados e é encarcerado na Babilônia até a morte; Nabuzaradã queima o templo do Senhor, o palácio real e todas as casas notáveis de Jerusalém, demolindo as muralhas ao redor; os babilônios quebram as grandes colunas de bronze chamadas Jaquim e Boaz, o mar de fundição e as bases que Salomão fizera, transportando todo o bronze, ouro e prata sagrados para a Babilônia; o sacerdote Seraías, o segundo sacerdote Sofonias e outros oficiais são executados em Ribla; registra os números das deportações realizadas por Nabucodonosor; encerra com um raio histórico de consolo: no trigésimo sétimo ano do cativeiro de Joaquim (Jeconias), rei de Judá, o novo imperador Evil-Merodaque assume o trono na Babilônia, liberta Joaquim da prisão, fala-lhe com bondade, coloca o seu trono acima dos outros monarcas cativos, muda-lhe as vestes de prisão e dá-lhe porção diária de mantimento à sua mesa até o dia de sua morte.',
    exposition: 'Jeremias 52 atua como epílogo factual documental que valida a totalidade do ministério de Jeremias perante a história pública. A destruição física do templo e a fragmentação dos adornos litúrgicos de bronze confirmam o fim da era pré-exílica, enquanto a graça final manifestada pelo rei babilônico ao conceder assento régio e sustento vitalício a Joaquim preserva a linhagem davídica e deixa acesa a chama escatológica da esperança messiânica.',
    life_application: 'Reconheça a fidelidade de Deus em cumprir Suas palavras em cada detalhe da história. Mantenha a esperança acesa mesmo nos momentos em que tudo parecer desfeito, confiando que Deus sabe preservar o remanescente e abrir portas de honra e recomeço após períodos de severa disciplina.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 49 a 52 de Jeremias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Jeremias' OR book = 'Jeremias') AND chapter = ?
  `);

  const insertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book,
      chapter,
      section_order,
      section_title,
      verse_range,
      biblical_text,
      exposition,
      life_application
    ) VALUES (
      @book,
      @chapter,
      @section_order,
      @section_title,
      @verse_range,
      @biblical_text,
      @exposition,
      @life_application
    )
  `);

  const runTransaction = db.transaction((data: ExpositionSeed[]) => {
    const chapters = [...new Set(data.map(d => d.chapter))];
    for (const chap of chapters) {
      deleteStmt.run(chap);
    }

    for (const row of data) {
      insertStmt.run(row);
      console.log(`✓ Inserido Jeremias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(jeremias49_52Data);
  console.log(`Concluído com sucesso! ${jeremias49_52Data.length} seções inseridas.`);
}

seed();
