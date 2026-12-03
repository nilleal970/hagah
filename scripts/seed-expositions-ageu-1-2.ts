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

const ageuData: ExpositionSeed[] = [
  {
    book: 'Ageu',
    chapter: 1,
    section_order: 1,
    section_title: 'O Confronto com as Casas Apaineladas e o Saquitel Furado: O Despertar do Remanescente e a Retomada do Templo',
    verse_range: '1-15',
    biblical_text: 'No segundo ano do rei Dario, no sexto mês, no primeiro dia do mês, a palavra do Senhor veio por meio do profeta Ageu a Zorobabel, filho de Sealtiel, governador de Judá, e a Josué, filho de Jozadaque, o sumo sacerdote; o Senhor confronta a alegação complacente da comunidade: \'Este povo diz: Não veio ainda o tempo, o tempo em que a Casa do Senhor deve ser edificada\'; o profeta replica em nome de Deus: \'Acaso é tempo de vós mesmos habitardes em casas apaineladas de madeira nobre, enquanto esta Casa jaz em ruínas?\'; convoca à autorreflexão moral: \'Considerai o vosso passado e os vossos caminhos: tendes semeado muito e colhido pouco; comeis, mas não vos fartais; bebeis, mas não vos saciais; vestis-vos, mas ninguém se aquece; e o que recebe salário, recebe-o num saquitel furado\'; o Senhor ordena que subam ao monte, tragam madeira e edifiquem a Casa para que nela se alegre e seja glorificado; explica que esperavam muito, mas o pouco recolhido foi dissipado pelo sopro divino porque cada um corria em favor da sua própria casa enquanto a Casa de Deus estava abandonada, razão pela qual os céus retiveram o orvalho e a terra a sua novidade, vindo seca sobre campos, trigo, mosto, azeite e o trabalho das mãos; diante do oráculo, Zorobabel, Josué e todo o remanescente do povo ouvem a voz do Senhor e as palavras de Ageu, temendo perante Deus; o profeta transmite a mensagem encorajadora do Senhor: \'Eu sou convosco, diz o Senhor\'; Deus desperta o espírito de Zorobabel, de Josué e de todo o remanescente, e eles vêm e começam a trabalhar na Casa do Senhor dos Exércitos, no vigésimo quarto dia do sexto mês.',
    exposition: 'Ageu 1 funda a literatura profética do pós-exílio desmontando a acomodação materialista da comunidade restaurada. O contraste visual entre os tetos luxuosos das residências particulares e o chão desolado do santuário desmascara a inversão de prioridades existenciais; a metáfora do \'saquitel furado\' formula a lei da esterilidade dos esforços humanos desprovidos de compromisso com a glória de Deus, culminando na rápida resposta comunitária liderada pela sinergia entre autoridade civil, sacerdotal e profética.',
    life_application: 'Examine com honestidade onde você tem investido suas principais energias, tempo e recursos materiais. Não relegue valores nobres, a família e a sua caminhada com Deus a segundo plano em busca de ambições egoístas, lembrando que o verdadeiro sustento e a realização plena nascem de um coração alinhado com propósitos elevados.'
  },
  {
    book: 'Ageu',
    chapter: 2,
    section_order: 1,
    section_title: 'A Glória da Segunda Casa e o Abalo das Nações: O Contágio da Pureza e Zorobabel como Anel de Selar',
    verse_range: '1-23',
    biblical_text: 'No sétimo mês, aos vinte e um dias do mês, a palavra do Senhor vem por Ageu interrogando quem dentre o povo restara que vira o primeiro templo na sua primeira glória e como o viam agora, não sendo ele aos seus olhos como nada; contudo, o Senhor exorta: \'Sê forte, Zorobabel; sê forte, Josué; e sê forte, todo o povo da terra, e trabalhai, porque eu sou convosco; segundo a aliança que fiz convosco quando saístes do Egito, o meu Espírito permanece no meio de vós; não temais\'; profetiza que mais uma vez, dentro de pouco tempo, abalará céus, terra, mar e a terra seca, abalando todas as nações para que venham as coisas preciosas dos povos e encha este templo de glória; proclama: \'Minha é a prata, e meu é o ouro, diz o Senhor dos Exércitos; a glória desta última casa será maior do que a da primeira, e neste lugar darei a paz\'; em seguida, no nono mês, aos vinte e quatro dias, propõe uma consulta jurídica aos sacerdotes sobre a lei: se alguém levar carne santa na orla de suas vestes e tocar em pão, guisado ou vinho, isso se tornará santo? Os sacerdotes respondem que não; se alguém impuro pelo contato com um cadáver tocar nessas coisas, isso se tornará impuro? Os sacerdotes respondem que sim; Deus aplica o princípio: assim é este povo perante Ele, pois as obras e ofertas de mãos impuras estavam contaminadas; contudo, a partir daquele dia em que se lançaram os alicerces do templo, mesmo quando a semente ainda não estava no celeiro nem a videira e a figueira haviam florido, o Senhor promete: \'Desde este dia vos abençoarei\'; sela o oráculo com a promessa a Zorobabel: abalará os tronos dos reinos e destruirá a força militar das nações, tomando a Zorobabel como Seu servo e pondo-o como anel de selar, porque o escolheu.',
    exposition: 'Ageu 2 articula a teodiceia da reconstrução modesta em contraposição à nostalgia paralisante do passado salomônico. A declaração de que a \'glória da segunda casa será maior\' desloca o valor da arquitetura monumental para a presença escatológica da paz divina e a atração das nações; a parábola jurídica sacerdotal desmascara a ilusão do ritualismo formal, demonstrando que a bênção genuína procede da consagração ética, culminando na figura de Zorobabel como anel de selar régio e prenúncio da linhagem messiânica davídica restaurada.',
    life_application: 'Não desanime nem despreze começos humildes comparando o seu presente com glórias passadas de terceiros. Trabalhe com ânimo, constância e retidão, na certeza de que a paz, a aprovação divina e as realizações mais duradouras brotam de um coração fiel e de atitudes perseverantes no bem.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Ageu 1-2...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'ageu' OR 
      book = 'Ageu'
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

  runTransaction(ageuData);
  console.log(`Concluído com sucesso! ${ageuData.length} seções inseridas.`);
}

seed();
