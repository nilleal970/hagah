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

const obadiasData: ExpositionSeed[] = [
  {
    book: 'Obadias',
    chapter: 1,
    section_order: 1,
    section_title: 'A Soberba nas Fendas das Rochas e a Violência contra o Irmão: O Juízo de Edom e o Reino do Senhor em Sião',
    verse_range: '1-21',
    biblical_text: 'Visão profética de Obadias acerca de Edom; o Senhor Deus envia um mensageiro entre as nações convocando-as a se levantarem para a batalha; Deus torna Edom pequeno entre os povos e grandemente desprezado; a soberba do seu coração o enganou por habitar nas fendas das rochas, em morada elevada e inacessível, dizendo intimamente: \'Quem me derrubará por terra?\'; o Senhor sentencia que, ainda que se eleve como a águia e ponha o seu ninho no meio das estrelas, dali o fará descer; ladrões ou vindimadores deixariam rabiscos, mas os bens de Esaú serão esquadrinhados e seus tesouros ocultos totalmente saqueados; os povos confederados e amigos que comiam o seu pão o trairão armando-lhe laços sem que haja nele discernimento; os sábios de Edom e os valentes de Temã perecerão no massacre; a causa do julgamento é a violência cometida contra o seu irmão Jacó no dia em que invasores estrangeiros saquearam seus bens e deitaram sortes sobre Jerusalém, comportando-se Edom como um deles; adverte com severidade: \'Não devias ter olhado com satisfação para o dia do teu irmão no tempo da sua desgraça; não devias ter-te alegrado sobre os filhos de Judá no dia da sua ruína; não devias ter falado com arrogância no dia da angústia; não devias ter entrado pela porta do meu povo para olhar a sua aflição, nem deitado mãos aos seus tesouros; não devias ter parado nas encruzilhadas para matar os que escapavam, nem ter entregado os sobreviventes no dia da aflição\'; proclama o princípio ético universal da retribuição no Dia do Senhor: \'Como tu fizeste, assim se fará contigo; o teu malfeito tornará sobre a tua cabeça\'; em contraste, no monte Sião haverá livramento e ele será santo, reconquistando a casa de Jacó as suas herdades; a casa de Jacó será fogo e a casa de José labareda, enquanto a casa de Esaú será palha consumida sem sobreviventes; os exilados possuirão o Neguebe, a Sefelá, as terras de Efraim, Samaria, Gileade e as cidades do sul; salvadores subirão ao monte Sião para julgar o monte de Esaú; e o livro conclui de forma majestosa com a consagração cósmica: \'E o reino será do Senhor\'.',
    exposition: 'Obadias 1 condensa a teologia da soberba geopolítica e a ética da fraternidade violada. A desconstrução da invulnerabilidade orográfica de Edom (as fortalezas de Seir/Petra) expõe a ilusão de segurança fundada em relevos físicos ou tratados pragmáticos; a série das oito proibições retroativas (\'não devias\') desmascara a malícia sádica que explora a fraqueza do irmão ferido, culminando na lei da reciprocidade moral da aliança (\'como fizeste, assim se fará contigo\') e no triunfo final do Reino de Deus.',
    life_application: 'Não se vanglorie de privilégios, estabilidade material ou defesas aparentes, lembrando que a soberba antecede a queda. Jamais se alegre com as dificuldades, tropeços ou perdas do próximo, mas pratique a empatia fraterna e a solidariedade, sabendo que as atitudes que semeamos retornam sobre as nossas vidas perante a justiça divina.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Obadias 1...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'obadias' OR 
      book = 'Obadias'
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

  runTransaction(obadiasData);
  console.log(`Concluído com sucesso! ${obadiasData.length} seção(ões) inserida(s).`);
}

seed();
