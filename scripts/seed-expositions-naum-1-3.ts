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

const naumData: ExpositionSeed[] = [
  {
    book: 'Naum',
    chapter: 1,
    section_order: 1,
    section_title: 'O Cântico Teofânico do Juízo e o Jugo Quebrado: A Fortaleza na Angústia e as Boas-Novas de Paz',
    verse_range: '1-15',
    biblical_text: 'Sentença contra Nínive em visão entregue a Naum, o elcosita; o Senhor é Deus zeloso e vingador, cheio de furor contra os Seus adversários; Ele é tardio em irar-se, grande em poder e jamais inocenta o culpado; o Seu caminho está no turbilhão e na tempestade, e as nuvens são a poeira dos Seus pés; repreende o mar e o seca, esgota os rios, e murcham Basã, o Carmelo e a flor do Líbano; os montes estremecem diante d\'Ele e as colinas se derretem; perante a Sua indignação quem subsistirá? A Sua fúria derrama-se como fogo e as rochas são despedaçadas por Ele; todavia, proclama a solene confissão de graça: \'O Senhor é bom, uma fortaleza no dia da angústia; e conhece os que confiam nele\'; com inundação transbordante consumirá Nínive e trevas perseguirão os Seus inimigos; não se levantará por duas vezes a tribulação, pois serão consumidos como espinhos entrelaçados e como restolho seco; de Nínive saiu quem maquinou o mal contra o Senhor, um conselheiro vil; o Senhor promete que, ainda que fossem fortes e numerosos, seriam ceifados; Deus quebrará o jugo que oprimia Judá e romperá as suas cadeias; decreta contra o rei assírio que o seu nome não será perpetuado e de seus templos cortará as imagens, preparando a sua sepultura por ser desprezível; conclui proclamando a libertação: \'Eis sobre os montes os pés do que traz boas-novas, do que anuncia a paz! Celebra as tuas festas, ó Judá, cumpre os teus votos, porque o ímpio nunca mais passará por ti; ele está totalmente destruído\'.',
    exposition: 'Naum 1 inaugura a teodiceia forense fundamentada na santidade intransigente de Javé perante a tirania imperial. O hino teofânico articula a tensão salutar entre a severidade cósmica contra a opressão e a acolhida protetora dos fiéis (\'fortaleza no dia da angústia\'); a derrocada definitiva de Nínive liberta a comunidade da aliança do terror militar, ecoando a proclamação das boas-novas de paz e celebração cúltica libertada de ameaças tributárias.',
    life_application: 'Deposite a sua segurança no Senhor, reconhecendo que Ele é refúgio seguro nas horas de aflição e justo defensor perante opressões injustas. Mantenha a serenidade e a fidelidade aos seus compromissos nobres, confiando que nenhuma força abusiva prevalecerá para sempre contra o bem e a verdade.'
  },
  {
    book: 'Naum',
    chapter: 2,
    section_order: 1,
    section_title: 'O Cerco e a Queda de Nínive: A Inundação dos Rios e a Desolação do Covil dos Leões',
    verse_range: '1-13',
    biblical_text: 'O destruidor sobe contra Nínive: o profeta ordena ironicamente que guardem as fortalezas, vigiem os caminhos, cinjam os lombos e reúnam todas as forças militares, pois o Senhor restaura a excelência de Jacó como a glória de Israel após os saqueadores os despojarem; descreve com vivacidade poética o assalto militar: os escudos dos valentes são vermelhos, os guerreiros vestem escarlate e os carros cintilam com aço flamejante no dia da preparação, agitando lanças de cipreste; os carros correm furiosos pelas ruas, chocam-se nos largos, parecem tochas acesas e relampejam como relâmpagos; o monarca convoca seus generais que tropeçam na marcha, apressam-se até os muros e preparam o abrigo de proteção; as comportas dos rios abrem-se com ímpeto torrencial e o palácio imperial derrete-se; a rainha ou nobreza é despojada e levada cativa, com suas servas gemendo como pombas e batendo nos peitos em desespero; Nínive fora como reservatório de águas desde a sua antiguidade, mas agora suas tropas fogem desordenadas sem olhar para trás, mesmo ao clamor de \'Parai, parai!\'; o profeta convoca ao saque: \'Saqueai a prata, saqueai o ouro!\', pois não há fim para seus tesouros acumulados e objetos preciosos; a cidade jaz vazia, esgotada e devastada: corações derretem-se, joelhos tremem, há dores nos lombos e rostos empalidecem; o oráculo lança a célebre sátira sobre o covil imperial: \'Onde está agora o covil dos leões e a pastagem dos leõezinhos, onde o leão passeava e o filhote do leão, sem que ninguém os atemorizasse? O leão despedaçava para os seus filhotes e estrangulava para as suas leoas, enchendo de presas as suas cavernas\'; o Senhor dos Exércitos sentencia: \'Eis que eu estou contra ti; queimarei os teus carros na fumaça, a espada devorará os teus leõezinhos, cortarei da terra a tua presa e não se ouvirá mais a voz dos teus embaixadores\'.',
    exposition: 'O capítulo 2 descreve a implosão de Nínive com uma das mais expressivas poesias de cerco militar de toda a Antiguidade. A abertura das comportas fluviais e o pânico das forças imperiais simbolizam o colapso irrefreável da metrópole que fizera do terror a sua marca; a metáfora do covil dos leões desconstrói a iconografia assíria régia de predadores invencíveis, expondo que o saqueador do mundo tornou-se presa esvaziada sob o julgamento do Senhor dos Exércitos.',
    life_application: 'Não confie em defesas materiais arrogantes nem apoie seus alicerces em atitudes de intimidação e força agressiva sobre os outros. Reconheça que riquezas e posições construídas sobre a exploração desmoronam com rapidez, enquanto a retidão, a modéstia e o respeito geram firmeza duradoura.'
  },
  {
    book: 'Naum',
    chapter: 3,
    section_order: 1,
    section_title: 'O Ai sobre a Cidade Sanguinária e a Queda de Nô-Amom: O Sono dos Pastores e a Ferida Incurável',
    verse_range: '1-19',
    biblical_text: 'Sentença de ais contra a cidade sanguinária, totalmente cheia de mentiras e violência, que nunca cessa a rapina; o texto ecoa os ruídos do massacre: estalo de açoites, estrondo de rodas, cavalos galopando e carruagens aos saltos; cavaleiros avançam brandindo espadas brilhantes e lanças reluzentes, amontoando multidão de feridos, cadáveres sem conta sobre os quais as tropas tropeçam; a causa do julgamento é a multidão das prostituições da bela meretriz, mestra das feitiçarias, que seduziu e escravizou nações inteiras por seus enganos e povos por suas artes ocultas; o Senhor dos Exércitos declara estar contra ela: levantará as suas saias sobre o seu rosto, exibirá a sua nudez às nações e a sua vergonha aos reinos, lançando sobre ela imundícias e tornando-a em espetáculo público asqueroso de modo que todo aquele que a vir fugirá dizendo que Nínive está desolada sem quem a console; desafia a cidade: \'És tu melhor do que Nô-Amom (Tebas), assentada entre os canais do rio Nilo com águas ao redor como muralha e fortaleza?\'; a Etiópia e o Egito eram a sua força ilimitada, e Pute e os líbios seus ajudadores, contudo ela foi levada cativa para o desterro, seus pequeninos despedaçados nas esquinas e seus nobres presos com correntes sob sortes lançadas; assim também Nínive embriagar-se-á e ocultar-se-á buscando refúgio; todas as suas fortalezas serão como figueiras com frutos temporãos: se as sacudirem, caem na boca do comedor; seus guerreiros são como mulheres e as portas da terra abrem-se aos inimigos com o fogo consumindo seus ferrolhos; convoca ironicamente a puxarem água para o cerco e amassarem o barro para fornos de tijolos, mas ali o fogo e a espada a consumirão como a lagarta devoradora; multiplicou seus mercadores mais do que as estrelas do céu e seus príncipes como gafanhotos acampados nas sebes em dia de frio: mas ao nascer do sol fogem sem que ninguém saiba onde estão; conclui com o lamento final ao monarca: \'Dormem os teus pastores, ó rei da Assíria; os teus nobres descansam; o teu povo está disperso pelos montes sem quem o congregue; não há alívio para a tua fratura; a tua ferida é mortal e incurável; todos os que ouvirem a tua notícia baterão palmas sobre ti, porque sobre quem não passou continuamente a tua maldade?\'.',
    exposition: 'Naum 3 pronuncia a necrópsia moral do império assírio através do \'ai\' forense contra a capital predatória. A lembrança histórica da queda da imperial Tebas (Nô-Amom) em 663 a.C. desfaz a ilusão ninivita de exceção histórica perante a justiça universal; a metáfora dos gafanhotos que se dispersam com o calor do sol retrata a deserção covarde das elites mercenárias, encerrando o livro com os aplausos aliviados da humanidade que festeja o fim definitivo de um regime edificado na barbárie.',
    life_application: 'Evite alimentar a duplicidade, a manipulação e a hostilidade em sua vida pessoal e nos negócios, pois o engano corrói a própria sustentação ética do indivíduo. Viva de modo honesto, construtivo e compassivo, deixando um legado pelo qual as pessoas sintam gratidão e respeito sincero, e não alívio com o seu afastamento.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Naum 1-3...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'naum' OR 
      book = 'Naum'
    ) AND chapter = ?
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
      console.log(`✓ Inserido ${row.book} ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(naumData);
  console.log(`Concluído com sucesso! ${naumData.length} seções inseridas.`);
}

seed();
