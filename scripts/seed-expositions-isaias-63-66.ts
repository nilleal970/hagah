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

const isaias63_66Data: ExpositionSeed[] = [
  {
    book: 'Isaías',
    chapter: 63,
    section_order: 1,
    section_title: 'O Guerreiro de Vestes Carmesins e a Memória das Misericórdias: O Lagar da Justiça e o Clamor pelo Redentor',
    verse_range: '1-19',
    biblical_text: 'Diálogo profético sobre quem é aquele que avança glorioso desde Edom e Bozra com vestes tingidas de vermelho, marchando na plenitude de Sua força e respondendo ser Ele quem fala em retidão, poderoso para salvar; indaga a razão de Seus trajes estarem manchados como os de quem pisa uvas no lagar, ao que o Guerreiro celeste replica ter pisado o lagar solitariamente, pois ninguém dentre os povos O apoiou no dia da vindicação dos oprimidos; o profeta recorda com gratidão as ternas misericórdias históricas do Senhor e Seu amor fiel por Israel nos tempos do Êxodo, quando o Santo Espírito os guiou e deu repouso; culmina em uma oração filial comovente suplicando que Deus olhe desde Sua santa habitação celestial, apelando: \'Tu és nosso Pai, ainda que Abraão não nos conheça e Israel não nos reconheça; Tu, ó Senhor, és nosso Pai e nosso Redentor desde a antiguidade\'.',
    exposition: 'Isaías 63 articula a tensão teológica entre a solene retribuição histórica contra os poderes opressores (metáfora do lagar cósmico) e a ternura pastoral das misericórdias da aliança. A confissão de fé que invoca a Deus como \'Pai\' (Abinu) ancora a redenção não em méritos genealógicos patriarcais passageiros, mas na paternidade soberana, permanente e redentora do Criador sobre a comunidade aflita.',
    life_application: 'Não se desespere diante de injustiças persistentes, sabendo que a retidão final e o juízo sobre a maldade pertencem a Deus. Aproxime-se do Senhor com a confiança de um filho perante um Pai amoroso, suplicando Sua graça e consolo nas horas mais difíceis da caminhada.'
  },
  {
    book: 'Isaías',
    chapter: 64,
    section_order: 1,
    section_title: 'A Oração para Rasgar os Céus e a Humildade perante o Oleiro: O Desvanecer como Folhas e a Confissão dos Culpados',
    verse_range: '1-12',
    biblical_text: 'Súplica ardente para que o Senhor rasgue os céus e desça, fazendo os montes tremerem diante de Sua presença como o fogo que queima a lenha e ferve a água, manifestando Seu nome aos adversários; recorda que desde a antiguidade nenhum olho jamais viu nem ouvido ouviu outro Deus fora dEle que faça maravilhas por aqueles que nEle esperam; confissão de profunda debilidade moral, reconhecendo que todas as supostas retidões humanas assemelham-se a trapos manchados perante a santidade divina; todos murcham como folhas secas e as iniquidades levam a comunidade como o vento; apelo comovente e filial à aliança: \'Agora, ó Senhor, Tu és nosso Pai; nós somos o barro, e Tu o nosso Oleiro; todos nós somos obra das tuas mãos\'; suplica para que o Senhor não se ire sobremaneira nem se lembre perpetuamente da culpa, contemplando as cidades santas assoladas e a ruína do templo onde os pais O louvaram.',
    exposition: 'O capítulo 64 representa o ápice da teologia da intercessão e da contrição comunitária na Bíblia hebraica. A metáfora do oleiro e do barro sublinha a total dependência ontológica e ética da humanidade perante a graça moldadora do Criador, onde a desconstrução radical de qualquer jactância ou mérito próprio abre espaço para o perdão restaurador do Pai.',
    life_application: 'Apresente-se diante de Deus com genuína humildade, despido de orgulho, presunção ou autojustificação. Coloque-se inteiramente nas mãos do Senhor como barro macio, permitindo que a sabedoria divina molde o seu caráter e restaure a sua vida com propósito.'
  },
  {
    book: 'Isaías',
    chapter: 65,
    section_order: 1,
    section_title: 'O Povo Obstinado, o Mosto no Cacho e os Novos Céus: O Remanescente Fiel e a Terra Renovada',
    verse_range: '1-25',
    biblical_text: 'O Senhor declara que Se fez acessível àqueles que não perguntavam por Ele e deixou-Se achar por quem não O buscava, enquanto estendeu Suas mãos o dia inteiro a um povo rebelde que segue caminhos errôneos e rituais degradantes dizendo presunçosamente: \'Afasta-te de mim, pois sou mais santo que tu\'; o Senhor promete que não destruirá tudo por amor dos Seus servos, assim como não se deita fora o cacho de uvas quando nele se acha mosto novo, preservando uma descendência de Jacó para herdar Seus montes; anuncia a inversão das sortes históricas entre os servos fiéis que se alegrarão e os zombadores impenitentes que terão vergonha; proclama a maravilhosa criação escatológica: \'Eis que crio novos céus e nova terra; e não haverá lembrança das coisas passadas, jamais virão à mente\'; Jerusalém é recriada para o regozijo, sem choro nem morte prematura, onde os justos edificam casas e nelas habitam, plantam vinhas e comem do seu fruto sem serem despojados por invasores; a harmonia cósmica é consumada quando o lobo e o cordeiro pastam juntos e nada fará dano em todo o santo monte.',
    exposition: 'Isaías 65 articula a doutrina da transição escatológica e da preservação do \'mosto no cacho\' (o remanescente da graça). A resposta definitiva de Deus ao colapso humano e ecológico da criação corrompida não é o aniquilamento niilista, mas uma Nova Criação cósmica caracterizada pela dignidade do trabalho comemorado, longevidade pacífica e reconciliação natural definitiva.',
    life_application: 'Não se conforme com padrões éticos corrompidos nem perca a esperança diante da decadência moral da sociedade. Trabalhe com integridade e dedicação, mantendo os olhos firmados na promessa divina de um tempo de renovação completa, justiça plena e paz sem fim.'
  },
  {
    book: 'Isaías',
    chapter: 66,
    section_order: 1,
    section_title: 'O Trono Cósmico, o Parto Repentino de Sião e o Juízo Final: O Consolo Materno e a Assembleia de Todas as Nações',
    verse_range: '1-24',
    biblical_text: 'O Criador declara: \'O céu é o meu trono, e a terra o estrado dos meus pés; que casa me edificareis vós, e que lugar para o meu repouso?\'; afirma que Sua mão fez todas as coisas, mas atenta com especial graça para o humilde, contrito de espírito e que treme da Sua palavra; desmascara os sacrifícios hipócritas desprovidos de obediência moral como abominações equivalentes a idolatria; surpreende ao narrar que Sião deu à luz antes de sentir dores de parto, gerando uma nação inteira num só instante por intervenção soberana; convoca todos os que amam Jerusalém a se alegrarem com ela, prometendo estender a paz como um rio caudaloso e a glória dos povos como torrente transbordante, consolando a comunidade como a mãe que acaricia e aconchega o filho nos braços; o Senhor manifesta Sua mão justiceira contra os rebeldes e a misericórdia aos servos; envia mensageiros sobreviventes às nações distantes (Társis, Pul, Lude, Tubal e Javã) para proclamarem Sua glória entre os gentios, que trarão os dispersos como oferta sagrada ao Senhor, escolhendo dentre eles sacerdotes e levitas; proclama que assim como os novos céus e a nova terra permanecerão perante Ele, assim subsistirá a posteridade dos fiéis adorando de sábado em sábado; encerra com a solene e austera advertência eterna sobre o destino vergonhoso dos que se rebelaram contra o Deus vivo.',
    exposition: 'Isaías 66 coroa o livro integrando a transcendência cósmica de Deus com Sua ternura maternal e o juízo escatológico. A obsolescência do templo material diante da atitude reverente do coração contrito culmina na universalização definitiva do culto: povos outrora considerados pagãos tornam-se ministros e sacerdotes perante o Senhor, assegurando a permanência eterna da nova comunidade reconciliada nos Novos Céus e Nova Terra.',
    life_application: 'Cultive uma atitude de sincera reverência e sensibilidade perante a Palavra de Deus, evitando a hipocrisia e a autossuficiência moral. Seja um instrumento acolhedor da graça divina, vivendo com a certeza de que a paz, o consolo maternal do Senhor e a justiça eterna prevalecerão para sempre.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 63 a 66 de Isaías...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Isaías' OR book = 'Isaias') AND chapter = ?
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
      console.log(`✓ Inserido Isaías ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(isaias63_66Data);
  console.log(`Concluído com sucesso! ${isaias63_66Data.length} seções inseridas.`);
}

seed();
