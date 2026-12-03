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

const jeremias34_38Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 34,
    section_order: 1,
    section_title: 'A Ruptura da Alforria dos Escravos e a Sentença de Sião: A Falsa Libertação e a Aliança Quebrada',
    verse_range: '1-22',
    biblical_text: 'A palavra do Senhor vem a Jeremias enquanto Nabucodonosor sitiava Jerusalém e as cidades restantes de Laquis e Azeca; o profeta adverte o rei Zedequias de que a cidade será entregue ao fogo e ele próprio falará face a face com o monarca babilônico, sendo levado cativo; o texto relata o solene pacto firmado por Zedequias e os nobres no templo para proclamarem a liberdade aos escravos e escravas hebreus, cumprindo a lei do repouso pactual; contudo, logo que o exército babilônico levantou momentaneamente o cerco para conter as tropas do Egito, a aristocracia de Judá quebrou a promessa e recapturou os libertos, reescravizando-os à força; o Senhor manifesta indignação perante a profanação do Seu nome e declara: \'Eis que proclamo contra vós a liberdade para a espada, a peste e a fome\', prometendo entregar os príncipes que cortaram o bezerro em duas partes e passaram pelo meio dele nas mãos dos caldeus que retornarão para queimar Jerusalém.',
    exposition: 'Jeremias 34 revela a baixeza moral da classe dirigente de Judá, que instrumentalizou um decreto pactual de emancipação apenas por conveniência militar sob ameaça de cerco, revogando cinicamente a alforria assim que o perigo imediato pareceu recuar. A ironia da retribuição divina (\'liberdade para a espada e para a peste\') desmascara a farsa do compromisso meramente conjuntural, demonstrando que a exploração humana constitui agressão frontal à santidade do Deus libertador.',
    life_application: 'Cumpra os seus compromissos éticos e promessas mesmo quando as circunstâncias de emergência passarem e as vantagens imediatas parecerem menores. Rejeite qualquer atitude oportunista que trate pessoas como instrumentos descartáveis de conveniência.'
  },
  {
    book: 'Jeremias',
    chapter: 35,
    section_order: 1,
    section_title: 'A Fidelidade dos Recabitas e a Desobediência de Judá: O Voto Perpétuo e a Repreensão Histórica',
    verse_range: '1-19',
    biblical_text: 'Nos dias de Jeoaquim, o Senhor ordena a Jeremias levar a família dos recabitas a uma das salas da casa de Deus e oferecer-lhes taças cheias de vinho para beber; Jaazanias e seus irmãos recusam formalmente a bebida, explicando que Jonadabe, filho de Recabe, seu ancestral, lhes dera uma ordem perpétua de não beber vinho, não construir casas de alvenaria, não semear sementes nem plantar vinhas, habitando em tendas para terem longevidade na terra peregrina; explicam que estavam em Jerusalém apenas refugiados das invasões dos caldeus e arameus; o Senhor utiliza a atitude deles como um monumento pedagógico contra Judá, contrastando a obediência inquebrável dos recabitas à ordem de um ancestral mortal com a rebeldia teimosa de Judá, que recusava atender aos constantes apelos do Deus Todo-Poderoso; proclama o julgamento sobre a cidade obstinada e pronuncia bênção perpétua sobre os recabitas, afirmando que jamais faltará varão da linhagem de Jonadabe que esteja na presença do Senhor.',
    exposition: 'O capítulo 35 contrapõe a firmeza moral de um clã nômade marginal à apostasia da capital da aliança. O teste público no templo não santifica o ascetismo em si, mas evidencia a escandalosa discrepância ética: se preceitos humanos podem suscitar fidelidade intergeracional rigorosa, a desobediência crônica do povo eleito aos mandamentos do Deus vivo torna-se indesculpável, assegurando aos fiéis recabitas uma dignidade perpétua no culto bíblico.',
    life_application: 'Cultive a fidelidade, a constância e a coerência com seus princípios fundamentais, sem se deixar moldar pela permissividade ou pelo relaxamento moral do ambiente ao redor. Honre a integridade das suas palavras e o respeito aos ensinamentos salutares recebidos.'
  },
  {
    book: 'Jeremias',
    chapter: 36,
    section_order: 1,
    section_title: 'O Rolo Queimado por Jeoaquim e a Pena Fiel de Baruque: A Lareira de Inverno e a Palavra Indestrutível',
    verse_range: '1-32',
    biblical_text: 'No quarto ano de Jeoaquim, o Senhor ordena a Jeremias tomar um rolo de pergaminho e nele escrever todas as palavras proféticas proferidas desde os dias de Josias; impedido de entrar na casa de Deus, Jeremias dita as palavras ao escriba Baruque, filho de Nerias, ordenando-lhe ler publicamente o rolo no templo em dia de jejum; Micaías ouve a leitura e relata aos oficiais no palácio real; os príncipes convocam Baruque para ler o documento em sua presença e estremecem ao ouvirem o teor das sentenças, orientando Baruque e Jeremias a se esconderem em lugar seguro; o rei Jeoaquim manda Jeudi trazer o rolo para seus aposentos de inverno; enquanto Jeudi lia três ou quatro colunas perante o rei e seus servos reunidos ao redor do braseiro, Jeoaquim cortava o texto com um canivete de escrivão e lançava os pedaços no fogo da lareira até consumir todo o pergaminho, sem que ninguém rasgasse suas vestes; o monarca manda prender Jeremias e Baruque, mas o Senhor os oculta; Deus ordena a Jeremias tomar outro rolo e redigir novamente todas as palavras queimadas, profetizando que a linhagem de Jeoaquim será desprovida de trono e seu corpo lançado ao calor do dia e à geada da noite, acrescentando-se ao novo rolo muitas palavras semelhantes.',
    exposition: 'Jeremias 36 documenta o confronto paradigmático entre o poder político despótico e a imutabilidade da literatura profética. A queima arrogante do rolo na lareira expressa a ilusão tirânica de suprimir realidades morais e juízos históricos mediante a destruição física do texto; a resposta divina da reprodução textual ampliada demonstra a indestrutibilidade da Palavra de Deus, que sobrevive incólume à intolerância e pune a soberba de quem tenta apagá-la.',
    life_application: 'Não rejeite nem tente ignorar verdades desconfortáveis que confrontam seus erros e atitudes inadequadas. Acolha com humildade a correção e o conselho edificante, reconhecendo que tentar silenciar a verdade não elimina as consequências da conduta moral.'
  },
  {
    book: 'Jeremias',
    chapter: 37,
    section_order: 1,
    section_title: 'A Prisão sob Falsa Traição e o Diálogo com Zedequias: A Porta de Benjamim e a Ração de Pão no Cárcere',
    verse_range: '1-21',
    biblical_text: 'Zedequias reina no lugar de Conias, colocado por Nabucodonosor, mas nem ele nem seus servos dão ouvidos às palavras do Senhor transmitidas por Jeremias; Zedequias envia emissários pedindo que o profeta ore a Deus, enquanto as tropas babilônicas se retiram momentaneamente de Jerusalém diante do avanço do exército de Faraó; o Senhor responde por meio de Jeremias alertando que as forças egípcias recuarão e os caldeus retornarão para queimar a cidade, assegurando que mesmo se o exército caldeu fosse dizimado restando apenas homens feridos em suas tendas, eles se levantariam para incendiar Jerusalém; Jeremias aproveita o alívio temporário para sair da cidade rumo à terra de Benjamim para tratar de negócios familiares; ao chegar à porta de Benjamim, o capitão da guarda, Jerias, prende-o acusando-o falsamente de desertar para os babilônios; apesar de sua negativa, Jeremias é açoitado pelos príncipes indignados e lançado nas celas subterrâneas da casa do escriba Jônatas; tempos depois, o rei Zedequias manda buscá-lo em segredo no palácio e indaga: \'Há alguma palavra do Senhor?\', ao que Jeremias responde com firmeza: \'Há; nas mãos do rei da Babilônia serás entregue\'; Jeremias implora para não retornar à prisão subterrânea de Jônatas para não morrer, e o rei ordena que fique detido no pátio da guarda recebendo diariamente um pão da rua dos padeiros até esgotar-se o mantimento da cidade.',
    exposition: 'O capítulo 37 retrata o colapso dos mecanismos judiciais regulares sob a histeria bélica e a covardia moral de um soberano vacilante. A falsa acusação de traição nacional lançada contra Jeremias revela como governos em decadência criminalizam a lucidez moral de quem desmente ilusões diplomáticas; a solicitude pessoal de Jeremias por integridade contrasta com o medo paralisante de Zedequias, que busca oráculos clandestinos sem coragem de obedecer à verdade.',
    life_application: 'Mantenha a firmeza nas suas convicções morais e na verdade, mesmo quando for alvo de calúnias, falsas acusações ou hostilidade no ambiente de trabalho. Seja prudente e saiba pleitear com respeito os seus direitos, confiando no amparo e na providência de Deus.'
  },
  {
    book: 'Jeremias',
    chapter: 38,
    section_order: 1,
    section_title: 'A Cisterna de Lama de Malquias e o Resgate por Ebede-Meleque: O Clamor da Asfixia e o Último Apelo a Zedequias',
    verse_range: '1-28',
    biblical_text: 'Oficiais da corte ouvem Jeremias proclamando que quem permanecer na cidade morrerá, mas quem se render aos caldeus salvará a sua vida; os nobres abordam o rei Zedequias exigindo a pena de morte do profeta, alegando que ele enfraquecia as mãos dos guerreiros; demonstrando fraqueza política, o monarca responde: \'Eis que ele está em vossas mãos, pois o rei nada pode contra vós\'; os príncipes lançam Jeremias na cisterna profunda de Malquias, filho do rei, no pátio da guarda, descendo-o com cordas; no local não havia água, mas apenas lodo denso, no qual o profeta atolou; o eunuco etíope Ebede-Meleque, membro do palácio real, ouve sobre o atentado, sai apressado até a porta de Benjamim e interpela publicamente o rei denunciando a maldade contra Jeremias e o risco iminente de morte por fome na cisterna; autorizado pelo rei com trinta homens, Ebede-Meleque recolhe trapos e panos velhos na despensa da vestimenta, instrui Jeremias a colocá-los sob as axilas sobre as cordas para não se ferir, e puxa o profeta do lodo para a segurança do pátio da guarda; em novo interrogatório secreto, Zedequias jura pela vida do Senhor não matá-lo se lhe disser a verdade; Jeremias reafirma seu apelo desesperado: se render-se aos comandantes babilônios, sua vida será poupada e Jerusalém não será incendiada, mas se recusar por medo de zombaria dos judeus desertores, a cidade arderá e sua família será levada ao cativeiro; Jeremias permanece no pátio da guarda até o dia da queda da cidade.',
    exposition: 'Jeremias 38 sintetiza a via dolorosa profética e a pedagogia da compaixão em tempos de desumanização. A coragem exemplar e a sensibilidade do etíope Ebede-Meleque (que usa trapos acolchoados para poupar as axilas feridas de Jeremias) constrange o clero e a corte nativa, enquanto o diálogo final desmascara a paralisia do rei Zedequias: o temor da opinião pública e da zombaria humana suplantou o temor a Deus, selando a ruína da metrópole histórica.',
    life_application: 'Não se omita diante de injustiças cometidas contra pessoas indefesas ao seu redor; tenha a iniciativa compassiva e destemida de prestar socorro como fez Ebede-Meleque. Tome suas decisões com base no dever ético e no respeito a Deus, jamais permitindo que o medo do julgamento alheio paralise suas escolhas corretas.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 34 a 38 de Jeremias...');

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

  runTransaction(jeremias34_38Data);
  console.log(`Concluído com sucesso! ${jeremias34_38Data.length} seções inseridas.`);
}

seed();
