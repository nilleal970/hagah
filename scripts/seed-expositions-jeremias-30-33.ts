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

const jeremias30_33Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 30,
    section_order: 1,
    section_title: 'O Livro da Consolação e a Angústia de Jacó: A Quebra do Jugo Opressor e o Retorno a Sião',
    verse_range: '1-24',
    biblical_text: 'Ordem divina a Jeremias para escrever em um rolo todas as palavras proferidas pelo Senhor, pois virão dias em que Deus mudará a sorte de Seu povo Israel e Judá, trazendo-os de volta à terra herdada; descreve o pavor e o tremor onde guerreiros vigorosos seguram a cintura com as mãos como mulheres em dores de parto; proclama que aquele tempo é a angústia de Jacó, mas dele ele será salvo; o Senhor dos Exércitos promete quebrar o jugo que pesava sobre o pescoço do povo e romper suas amarras, de modo que não mais servirão a tiranos estrangeiros, mas servirão ao Senhor seu Deus e ao rei davídico que lhes será suscitado; exorta Jacó a não temer, pois o Senhor o salvará de terras distantes e corrigirá o Seu povo com moderação e justiça; a ferida outrora considerada incurável será sarada por Deus, que reedificará a cidade sobre as suas colinas e restaurará a honra e o louvor da comunidade.',
    exposition: 'Jeremias 30 inaugura o chamado \'Livro da Consolação\' de Jeremias (capítulos 30 a 33). A ordem expressa de redigir essas palavras em rolo garante a preservação jurídica da promessa para além da crise imediata do cativeiro; a dialética entre a severidade da \'angústia de Jacó\' e a libertação soberana assegura que a pedagogia do juízo desemboca no restabelecimento do pacto messiânico davídico.',
    life_application: 'Não perca a esperança mesmo quando enfrentar períodos de intensa pressão ou incerteza. Confie que os propósitos de restauração de Deus superam as crises presentes, lembrando-se de que a disciplina divina tem o objetivo de curar e reerguer a sua vida com dignidade.'
  },
  {
    book: 'Jeremias',
    chapter: 31,
    section_order: 1,
    section_title: 'O Amor Eterno, o Pranto de Raquel e a Nova Aliança: A Lei no Coração e o Perdão Perpétuo',
    verse_range: '1-40',
    biblical_text: 'O Senhor declara que será o Deus de todas as famílias de Israel e elas serão o Seu povo; proclama com profunda ternura: \'Com amor eterno te amei; com benignidade leal te atraí\'; a virgem de Israel voltará a ornar-se com tamborins e a plantar vinhas nas colinas de Samaria; ouve-se uma voz em Ramá, pranto e choro amargo de Raquel carpindo seus filhos e recusando consolo porque eles já não existem; o Senhor responde com autoridade consoladora ordenando que refreie a voz de choro e as lágrimas dos olhos, pois há esperança para o seu futuro e os filhos retornarão dos territórios inimigos; perante o arrependimento sincero de Efraim, Deus comove-se como pai perante o filho amado; promulga o ponto culminante da revelação profética: \'Eis que vêm dias em que firmarei uma Nova Aliança com a casa de Israel e com a casa de Judá; não como a aliança que fiz com seus pais quando os tomei pela mão para tirá-los do Egito, aliança que violaram; mas esta será a aliança: porei a minha lei no seu interior e a escreverei no seu coração; serei o seu Deus e eles serão o meu povo; perdoarei a sua iniquidade e dos seus pecados jamais me lembrarei\'; afirma que essa aliança é mais firme do que as leis cósmicas do sol, da lua e das estrelas.',
    exposition: 'Jeremias 31 constitui a mais sublime cúpula teológica de toda a profecia veterotestamentária. O consolo filial supera a tragédia de Ramá para inaugurar a escatologia da Nova Aliança: o pacto deixa de ser exteriorizado em tábuas de pedra vulneráveis à desobediência para ser gravado ontologicamente no coração humano mediante a regeneração espiritual, coroado pelo cancelamento definitivo e incondicional da culpa culpável.',
    life_application: 'Acolha com gratidão o amor constante de Deus e o perdão completo que Ele oferece para suas falhas. Permita que os valores da verdade e do amor sejam gravados no mais profundo da sua consciência, guiando espontaneamente as suas decisões cotidianas com retidão.'
  },
  {
    book: 'Jeremias',
    chapter: 32,
    section_order: 1,
    section_title: 'A Compra do Campo em Anatote durante o Cerco: A Fé Prática no Cárcere e o Deus do Impossível',
    verse_range: '1-44',
    biblical_text: 'No décimo ano de Zedequias, enquanto o exército de Nabucodonosor sitiava Jerusalém e Jeremias achava-se encarcerado no pátio da guarda do palácio, a palavra do Senhor instrui o profeta a exercer o direito de resgate familiar comprando o campo de seu primo Hanamel em Anatote; Jeremias adquire a propriedade por dezessete siclos de prata, pesa a prata na balança, assina e sela a escritura de compra perante testemunhas e entrega os documentos a Baruque, ordenando que os guarde em um vaso de barro para que se preservem por muitos dias, declarando: \'Casas, campos e vinhas voltarão a ser comprados nesta terra\'; em seguida, o profeta ora ao Criador exaltando Sua soberania que fez os céus e a terra: \'Nada é demasiadamente difícil para ti\'; confessa a retidão divina perante o cerco babilônico que ergue rampas contra a cidade desolada; o Senhor responde confirmando que é o Deus de toda a humanidade perante quem nada é impossível, explicando que embora a cidade seja entregue ao fogo pelos pecados acumulados, Ele reunirá os dispersos, conceder-lhes-á um só coração e um só caminho e firmará uma aliança eterna para lhes fazer o bem com toda a Sua alma.',
    exposition: 'Jeremias 32 apresenta uma das mais extraordinárias lições de fé prática e teologia materializada das Escrituras. Ao desembolsar patrimônio líquido real para adquirir terras ocupadas por tropas inimigas sob ordens divinas, o profeta autentica sua mensagem de esperança: o futuro histórico da comunidade está garantido para além do colapso militar iminente pela fidelidade criadora do Deus do impossível.',
    life_application: 'Demonstre a sua fé por meio de atitudes concretas e coerentes de esperança, mesmo quando o cenário ao seu redor parecer sombrio ou desanimador. Creia que nada é impossível para o poder de Deus, plantando com responsabilidade e paciência as sementes do seu futuro.'
  },
  {
    book: 'Jeremias',
    chapter: 33,
    section_order: 1,
    section_title: 'A Revelação no Pátio da Guarda e a Promessa de Restauração: A Cura de Sião e as Leis Inabaláveis do Dia e da Noite',
    verse_range: '1-26',
    biblical_text: 'A palavra do Senhor vem a Jeremias pela segunda vez, enquanto ele ainda se encontrava detido no pátio da guarda: \'Clama a mim, e responder-te-ei; e anunciar-te-ei coisas grandes e firmes que não sabes\'; o Senhor afirma que os palácios e casas demolidos para reforçar as defesas contra as trincheiras inimigas serão testemunhas da destruição provocada pela indignação divina, mas promete trazer saúde, cura e abundância de paz e verdade à cidade; perdoará as iniquidades cometidas e restabelecerá o júbilo, a voz de regozijo do noivo e da noiva e o cântico de gratidão nos átrios sagrados: \'Dai graças ao Senhor dos Exércitos, porque o Senhor é bom, e a sua benignidade dura para sempre\'; reafirma que os pastores voltarão a contar o rebanho pelas cidades das colinas e da planície; ratifica solenemente a promessa do Renovo de Justiça brotando da linhagem de Davi e a perpetuidade do serviço sacerdotal; sela a imutabilidade do pacto divino: \'Se puderdes invalidar a minha aliança com o dia e a minha aliança com a noite, de tal modo que não haja dia e noite a seu tempo, também se poderá invalidar a minha aliança com o meu servo Davi e com os levitas que ministram diante de mim\'.',
    exposition: 'Jeremias 33 encerra com chave de ouro o Livro da Consolação ligando a cura psicossocial da nação à imutabilidade cósmica da aliança. A garantia do restabelecimento davídico e sacerdotal é equiparada à própria estabilidade gravitacional e astronômica do universo, afirmando que a graça salvífica possui raízes tão sólidas quanto as próprias ordens da criação divina.',
    life_application: 'Busque a Deus em oração confiante nas horas de maior confinamento ou limitação de recursos. Confie na constância inabalável do cuidado do Senhor, mantendo a postura de gratidão e louvor diário pela certeza da restauração e da paz que Ele concede à sua história.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 30 a 33 de Jeremias...');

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

  runTransaction(jeremias30_33Data);
  console.log(`Concluído com sucesso! ${jeremias30_33Data.length} seções inseridas.`);
}

seed();
