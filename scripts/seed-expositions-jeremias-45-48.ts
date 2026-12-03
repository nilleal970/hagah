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

const jeremias45_48Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 45,
    section_order: 1,
    section_title: 'A Mensagem Pessoal ao Escriba Baruque: O Desalento Vocacional e a Promessa da Vida por Despojo',
    verse_range: '1-5',
    biblical_text: 'Palavra transmitida por Jeremias a Baruque, filho de Nerias, no quarto ano de Jeoaquim, após o escriba ter registrado as profecias no rolo; Baruque lamenta em profunda crise emocional: \'Ai de mim agora! Porque o Senhor acrescentou tristeza à minha dor; estou exausto de gemer e não encontro repouso\'; o Senhor responde lembrando Sua própria soberania sobre a criação: \'Eis que o que edifiquei estou derrubando, e o que plantei estou arrancando, e isso em toda a terra\'; adverte com carinho e firmeza paternal: \'E buscas tu grandezas para ti mesmo? Não as busques; pois eis que trarei calamidade sobre toda a carne, diz o Senhor; mas a ti darei a tua vida por despojo em todos os lugares para onde fores\'.',
    exposition: 'Jeremias 45 constitui um dos mais intimistas e comoventes memoriais biográficos do cânon. No vértice da derrocada nacional, o escriba Baruque sofre exaustão psicológica diante da tragédia iminente; a resposta divina desconstrói ambições de prestígio mundano pessoal em tempos de comoção histórica e assegura a sobrevivência física como concessão graciosa e inestimável da Providência.',
    life_application: 'Não busque privilégios egoístas, autopromoção ou vaidades pessoais quando o ambiente ao redor exigir sobriedade e solidariedade. Agradeça pelo dom da vida e pela proteção que Deus concede, encontrando contentamento e paz na fidelidade ao seu dever diário.'
  },
  {
    book: 'Jeremias',
    chapter: 46,
    section_order: 1,
    section_title: 'A Derrota do Faraó em Carquêmis e o Exílio do Nilo: O Dia da Vingança e o Consolo ao Servo Jacó',
    verse_range: '1-28',
    biblical_text: 'Início dos oráculos contra as nações estrangeiras; sentença contra o exército do Faraó Neco junto ao rio Eufrates em Carquêmis, derrotado por Nabucodonosor; ordem irônica para aprontar escudos, selar cavalos e afiar lanças, pois o exército nilótico foge aterrorizado perante o Dia do Senhor Deus dos Exércitos, dia de vingança contra os adversários; o Egito que transbordava como o Nilo é retalhado e nem os remédios de Gileade podem curá-lo; descreve o avanço babilônico sobre Mênfis e Tafnes com carros cortantes; contudo, encerra com palavra luminosa de restauração a Israel: \'Não temas, tu, meu servo Jacó, nem te espantes, ó Israel; porque eis que te livrarei de terras distantes e a tua descendência da terra do cativeiro; Jacó voltará e terá descanso e tranquilidade, sem ninguém que o atemorize; eu te corrigirei com medida, mas de todo não te deixarei impune\'.',
    exposition: 'O capítulo 46 abre o bloco dos oráculos internacionais (46 a 51) narrando a batalha decisiva de Carquêmis (605 a.C.), ponto de inflexão geopolítico que marcou o fim da hegemonia militar egípcia na Ásia ocidental. A soberania histórica de Deus reduz os exércitos imperiais a pó, enquanto preserva o compromisso pactual com Jacó através de uma correção pedagógica medida.',
    life_application: 'Não apoie sua segurança na força ostensiva de recursos terrenos ou no poder de homens mortais. Confie na promessa de proteção que Deus mantém sobre os Seus servos, sabendo que as disciplinas da vida têm propósitos pedagógicos de aperfeiçoamento e restauração.'
  },
  {
    book: 'Jeremias',
    chapter: 47,
    section_order: 1,
    section_title: 'As Águas Inundantes do Norte e a Ruína da Filístia: O Galope dos Cavalos e a Espada Incansável',
    verse_range: '1-7',
    biblical_text: 'Palavra do Senhor a Jeremias contra os filisteus, antes que Faraó ferisse Gaza; as forças invasoras avançam do norte como águas transbordantes que se tornam torrente avassaladora, submergindo a terra, as cidades e os seus moradores, fazendo homens gritarem em desespero; ao estrondo ruidoso dos cascos dos cavalos de guerra caldeus, os pais não olham para trás a favor dos próprios filhos, de mãos frouxas e paralisadas de terror; desolação completa cai sobre os remanescentes da ilha de Caftor, com calvície de luto sobre Gaza e silêncio assombrado sobre Ascalom; o profeta geme contemplando a voracidade do combate: \'Ah, espada do Senhor! Até quando deixarás de repousar? Volta para a tua bainha, aquieta-te e cala-te!\'; contudo, responde à própria indagação: \'Como podes repousar, se o Senhor te deu ordem contra Ascalom e contra a costa marítima? Para lá é que Ele a designou\'.',
    exposition: 'Jeremias 47 diagnostica a derrocada definitiva dos filisteus, vizinhos e adversários históricos milenares de Judá. O diálogo poético entre o profeta e a \'espada do Senhor\' personaliza o juízo como decreto moral inabalável contra o orgulho litorâneo, demonstrando que nenhuma confederação costeira sobrevive à ordem soberana do Juiz supremo de toda a terra.',
    life_application: 'Reconheça a brevidade das disputas terrenas e a fragilidade das defesas meramente humanas. Busque a reconciliação e a retidão com as pessoas, lembrando-se de que a soberba e a rivalidade persistente conduzem ao colapso e à instabilidade moral.'
  },
  {
    book: 'Jeremias',
    chapter: 48,
    section_order: 1,
    section_title: 'O Vinho Assentado na Borra e o Orgulho de Moabe: A Queda das Cidades Fortes e as Lágrimas Proféticas',
    verse_range: '1-47',
    biblical_text: 'Sentença dramática sobre Moabe, cujas fortalezas de Nebo e Quiriataim são desmanteladas e cobertas de confusão; denuncia a confiança arrogante moabita em suas obras e tesouros, anunciando que o ídolo Quemos irá para o cativeiro com sacerdotes e príncipes; compara Moabe a um vinho que esteve sempre sossegado sobre a sua borra, sem nunca ter sido mudado de vasilha em vasilha nem conhecido o exílio, razão pela qual reteve o seu aroma e sabor orgulhoso; mas o Senhor enviará derramadores que despejarão suas vasilhas e quebrarão seus jarros; os chifres e braços de Moabe são quebrados e o país cambaleia como um ébrio na própria imundície; o profeta geme em profunda compaixão declarando que o seu coração estremece por Moabe como harpa lírica perante a ruína das vinhas de Sibma; contudo, encerra o oráculo com um raio de esperança: \'Mudarei a sorte de Moabe nos últimos dias, diz o Senhor\'.',
    exposition: 'O capítulo 48 realiza uma contundente crítica teológica e cultural contra o isolamento privilegiado de Moabe. A imagem do vinho que não mudou de vasilha ilustra o perigo espiritual do conformismo inalterado que cristaliza a presunção; as lágrimas empáticas do profeta revelam o caráter pastoral da literatura profética, concluindo com a surpresa da graça futura aberta até para os povos transjordanianos.',
    life_application: 'Não se acomode em zonas de conforto ou em sentimentos de autossuficiência moral provocados por tempos prolongados de facilidade. Mantenha-se flexível, vigilante e sensível perante a vida, buscando renovação constante no aprendizado e na humildade diária.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 45 a 48 de Jeremias...');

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

  runTransaction(jeremias45_48Data);
  console.log(`Concluído com sucesso! ${jeremias45_48Data.length} seções inseridas.`);
}

seed();
