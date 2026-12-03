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

// 2. Dados exegéticos e expositivos calibrados individualmente para 2 Samuel 13 a 24
const segundoSamuelSegundaMetade: ExpositionSection[] = [
  // 2 Samuel 13
  {
    book: '2 Samuel',
    chapter: 13,
    section_order: 1,
    section_title: 'A Tragédia de Amnom, o Luto de Tamar e a Vingança Fratricida de Absalão',
    verse_range: '1-39',
    biblical_text: 'Amnom violenta sua meia-irmã Tamar sob o conselho astuto de Jonadabe e passa a odiá-la; Davi se enfurece mas não disciplina o primogênito; dois anos depois, na tosquia de Baal-Hazor, Absalão manda assassinar Amnom e foge para Gesur.',
    exposition: 'A espada profetizada por Natã começa a ferir a intimidade do palácio. A passividade paterna de Davi em corrigir e fazer justiça pela honra de sua filha Tamar abre espaço para a amargura crônica de Absalão, transformando a dor reprimida em homicídio planejado.',
    life_application: 'Não negligencie a disciplina amorosa e justa no seio familiar. A omissão diante de erros graves nos relacionamentos próximos gera feridas profundas e ressentimentos destrutivos.'
  },

  // 2 Samuel 14
  {
    book: '2 Samuel',
    chapter: 14,
    section_order: 1,
    section_title: 'A Mulher Sábia de Tecoa e o Retorno Parcial de Absalão',
    verse_range: '1-33',
    biblical_text: 'Joabe envia uma mulher astuta de Tecoa que convence Davi através de uma parábola: \'Deus não tira a vida, mas arquiteta meios para que o banido não fique banido\'; Absalão retorna a Jerusalém, mas vive dois anos sem ver a face do rei até incendiar a cevada de Joabe.',
    exposition: 'O retorno de Absalão é uma conciliação imperfeita e meramente diplomática, desprovida de arrependimento moral e perdão genuíno. A distância afetiva imposta por Davi alimenta o ressentimento e a sede de protagonismo político do jovem príncipe.',
    life_application: 'A verdadeira reconciliação exige perdão pleno e diálogo transparente. Evite distanciamentos frios que alimentam mágoas; resolva as divergências com sinceridade e restauração real.'
  },

  // 2 Samuel 15
  {
    book: '2 Samuel',
    chapter: 15,
    section_order: 1,
    section_title: 'A Conspiração em Hebrom, o Golpe de Estado e a Fuga em Lágrimas pelo Olivete',
    verse_range: '1-37',
    biblical_text: 'Absalão furta o coração dos homens de Israel na porta da cidade; declara-se rei em Hebrom com o apoio de Aitofel; Davi foge descalço, com a cabeça coberta e chorando pelo monte das Oliveiras, enviando a Arca de volta e comissionando Husai para frustrar os conselhos da conspiração.',
    exposition: 'A humilhação do rei idoso expõe a fragilidade do poder terreno. Davi aceita a disciplina divina com submissão sublime: recusa transformar a Arca em amuleto político e entrega seu destino à soberania do Senhor (\'Se Ele disser: Não tenho prazer em ti, eis-me aqui\').',
    life_application: 'Nos momentos em que você for traído ou despojado de posições, mantenha o coração humilde perante a soberania de Deus. Submeta-se ao Pai com serenidade, pois Ele é quem restaura a dignidade dos Seus filhos.'
  },

  // 2 Samuel 16
  {
    book: '2 Samuel',
    chapter: 16,
    section_order: 1,
    section_title: 'A Falsidade de Ziba, as Maldições de Simei e o Conselho Devasso de Aitofel',
    verse_range: '1-23',
    biblical_text: 'Ziba difama Mefibosete para obter suas terras; Simei apedreja e amaldiçoa Davi chamando-o de homem sanguinário; Davi impede Abisai de matá-lo (\'Deixai-o amaldiçoar, pois o Senhor lho ordenou\'); Absalão entra em Jerusalém e arma uma tenda no terraço perante todo o Israel.',
    exposition: 'A maturidade espiritual de Davi brilha na recusa em revidar aos insultos de Simei, enxergando além da afronta humana a soberana mão purificadora de Deus. O ato escandaloso de Absalão no terraço cumpre à risca a retribuição profética pronunciada por Natã.',
    life_application: 'Não gaste energia retrucando ofensas, pedras ou calúnias nos momentos de dificuldade. Deixe a defesa da sua integridade nas mãos do Senhor e guarde seu coração puro de vingança.'
  },

  // 2 Samuel 17
  {
    book: '2 Samuel',
    chapter: 17,
    section_order: 1,
    section_title: 'O Conselho Astuto de Husai, o Suicídio de Aitofel e o Socorro em Maanaim',
    verse_range: '1-29',
    biblical_text: 'Aitofel aconselha ataque imediato, mas Husai persuade Absalão a convocar todo o Israel atrasando a marcha; Aitofel percebe a ruína da rebelião e enforca-se; Davi é socorrido em Maanaim com camas, bacias e alimentos generosos por Sobi, Maquir e o idoso Barzilai.',
    exposition: 'Deus frustra o conselho brilhante de traidores atendendo à súplica de Davi no monte. Em meio à privação do exílio, a graça providencial levanta estranhos e amigos leais como Barzilai para nutrir e consolar o ungido e sua comitiva no cansaço do deserto.',
    life_application: 'Deus desbarata as conspirações armadas contra os Seus propósitos e levanta socorro providencial nos desertos da vida. Confie na fidelidade dAquele que envia provisão no momento exato da fadiga.'
  },

  // 2 Samuel 18
  {
    book: '2 Samuel',
    chapter: 18,
    section_order: 1,
    section_title: 'A Batalha no Bosque de Efraim, os Cabelos no Carvalho e a Dor Extrema: \'Meu Filho Absalão!\'',
    verse_range: '1-33',
    biblical_text: 'Davi ordena aos generais poupar a vida do rapaz; na floresta de Efraim, Absalão fica preso pelos cabelos na copa de um grande carvalho montado num mulo; Joabe o transpassa com três dardos; o mensageiro Cusi traz a notícia e Davi sobe à sala sobre a porta chorando em desespero: \'Quem me dera que eu morrera por ti, Absalão, meu filho!\'.',
    exposition: 'A beleza física e a vaidade dos longos cabelos tornaram-se o instrumento da ruína mortal de Absalão. O pranto desesperado de Davi revela a angústia de um pai que preferiria dar a própria vida para resgatar o filho rebelde, prenunciando o sacrifício de amor da cruz.',
    life_application: 'A soberba e a autoconfiança fundamentadas em vaidades humanas terminam em laço mortal. Ame e interceda pela sua família com urgência, valorizando os relacionamentos antes que seja tarde demais.'
  },

  // 2 Samuel 19
  {
    book: '2 Samuel',
    chapter: 19,
    section_order: 1,
    section_title: 'A Dura Repreensão de Joabe, o Retorno do Rei e a Clemência com os Inimigos',
    verse_range: '1-43',
    biblical_text: 'Joabe confronta o luto paralisante de Davi alertando que seu desespero desonrava os guerreiros leais; Davi senta-se à porta; atravessa o Jordão perdoando a Simei, esclarecendo a verdade com Mefibosete e honrando Barzilai com gratidão real.',
    exposition: 'O discernimento pragmático de Joabe desperta o rei para seu dever público de liderança perante a nação. Na travessia de volta, Davi atua como restaurador da paz, rejeitando vinganças políticas e demonstrando magnanimidade compassiva com os que outrora vacilaram.',
    life_application: 'Saiba erguer a cabeça e retomar suas responsabilidades de vida mesmo após perdas dolorosas. Seja um líder que promove a conciliação, acolhe os arrependidos e honra os amigos leais.'
  },

  // 2 Samuel 20
  {
    book: '2 Samuel',
    chapter: 20,
    section_order: 1,
    section_title: 'A Insurreição de Seba, a Morte de Amasa e a Sabedoria da Mulher de Abel',
    verse_range: '1-26',
    biblical_text: 'Seba, filho de Bicri, toca a trombeta incitando o norte a romper com Davi; Joabe assassina Amasa traiçoeiramente com um beijo simulado; persegue Seba até Abel-Bete-Maaca; uma mulher sábia da cidade dialoga do muro com Joabe e entrega a cabeça do rebelde, preservando toda a cidade da destruição.',
    exposition: 'A discórdia tribal quase deflagra nova fratura institucional em Israel. Mais uma vez, uma mulher sábia e lúcida intervém na narrativa bíblica para estancar o derramamento de sangue inocente, provando que a diplomacia prudente supera a fúria das armas de cerco.',
    life_application: 'A sabedoria prática e pacificadora tem poder para salvar famílias, igrejas e comunidades inteiras de tragédias desnecessárias. Use palavras de discernimento para desarmar conflitos e proteger a paz.'
  },

  // 2 Samuel 21
  {
    book: '2 Samuel',
    chapter: 21,
    section_order: 1,
    section_title: 'A Fome pelos Gibeonitas, a Vigília Fiel de Rispa e a Queda dos Gigantes Filisteus',
    verse_range: '1-22',
    biblical_text: 'Três anos de fome assolam a terra pelo massacre dos gibeonitas perpetrado por Saul; o zelo de Rispa velando dia e noite os corpos dos filhos executados comove Davi, que recolhe com honra os ossos de Saul e Jônatas; velhos soldados de Davi abatem os gigantes remanescentes de Gate.',
    exposition: 'A quebra de alianças históricas tem repercussões morais geracionais perante a justiça divina. A fidelidade heroica e materna de Rispa contra aves de rapina ensina o valor inegociável da dignidade no luto, enquanto o abatimento dos gigantes prova que Davi multiplicou guerreiros valorosos na nação.',
    life_application: 'Cumpra seus juramentos e honre alianças assumidas perante Deus e as pessoas. Inspire outros a superarem seus próprios gigantes através do seu testemunho de coragem e integridade.'
  },

  // 2 Samuel 22
  {
    book: '2 Samuel',
    chapter: 22,
    section_order: 1,
    section_title: 'O Hino da Redenção: O Senhor é o Meu Rochedo, Fortaleza e Libertador',
    verse_range: '1-51',
    biblical_text: 'Davi entoa a grandiosa ode de louvor quando o Senhor o livrou de todos os seus inimigos e das mãos de Saul: \'O Senhor é o meu rochedo, o meu lugar forte e o meu libertador... Com o puro te mostras puro, mas com o perverso te mostras indomável\'.',
    exposition: 'O Cântico de Davi (paralelo quase exato do Salmo 18) é a súmula teológica de toda a sua biografia. O rei não atribui sua preservação a proezas militares ou astúcia política, mas à fidelidade pactual do Senhor que desce dos céus em teofania para socorrer Seu servo humilde.',
    life_application: 'Faça da sua história um cântico vivo de adoração e gratidão à fidelidade de Deus. Em qualquer circunstância de perigo ou desamparo, encontre refúgio seguro no Rochedo da sua salvação.'
  },

  // 2 Samuel 23
  {
    book: '2 Samuel',
    chapter: 23,
    section_order: 1,
    section_title: 'As Últimas Palavras de Davi e o Catálogo dos Valentes de Belém',
    verse_range: '1-39',
    biblical_text: 'O oráculo derradeiro do doce salmista de Israel sobre o governante justo que domina no temor de Deus como a luz da alvorada; o registro das façanhas heroicas dos principais valentes: Josabe-Bassebete, Eleazar, Samá e os três que romperam o arraial filisteu para buscar água do poço de Belém.',
    exposition: 'O testamento espiritual de Davi delineia o modelo ideal de liderança divina. O comovente episódio da água de Belém — derramada por Davi como libação a Deus porque representava o sangue daqueles homens devotos — atesta por que seus soldados eram capazes de atos sobre-humanos de lealdade por seu líder.',
    life_application: 'Lidere as pessoas com tamanho amor e integridade que elas se sintam inspiradas a dar o melhor de si. Reconheça e valorize com reverência o sacrifício e o esforço de todos os que caminham com você.'
  },

  // 2 Samuel 24
  {
    book: '2 Samuel',
    chapter: 24,
    section_order: 1,
    section_title: 'O Censo da Autossuficiência, a Peste Purificadora e o Altar na Eira de Araúna',
    verse_range: '1-25',
    biblical_text: 'Davi realiza o censo militar das tropas com orgulho carnal; ferido na consciência, escolhe cair nas mãos misericordiosas do Senhor perante a peste; vê o Anjo estender a espada sobre Jerusalém e ergue um altar na eira de Araúna, recusando oferecer ao Senhor aquilo que não lhe custasse nada.',
    exposition: 'O livro conclui onde a glória futura do Templo haveria de se assentar: o monte Moriá (a eira de Araúna). O princípio imortal de Davi de que não oferecerá a Deus holocausto sem custo define a essência da verdadeira adoração: sacrifício que custa a entrega voluntária do próprio coração perante a graça que estanca o juízo.',
    life_application: 'Não coloque a sua confiança no número de suas forças, finanças ou conquistas materiais. Adore a Deus com inteireza de coração, oferecendo ao Senhor aquilo que verdadeiramente tem valor para você.'
  }
];

// 3. Atualizar em transação os capítulos 13 a 24 de 2 Samuel
const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
  WHERE id = ?
`);

const runUpdate = db.transaction(() => {
  for (const item of segundoSamuelSegundaMetade) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run(
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application,
        existing.id
      );
      console.log(`🔄 Atualizado: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(
        item.book,
        item.chapter,
        item.section_order,
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application
      );
      console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

runUpdate();

const total2Samuel = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('2 Samuel') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('2 Samuel') as { chapter: number }[];

console.log('\n🎉 Seed de 2 Samuel 13 a 24 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de 2 Samuel: ${total2Samuel.count}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Samuel: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
