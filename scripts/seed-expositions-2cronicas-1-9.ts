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
    chapter: 1,
    section_order: 1,
    section_title: 'A Humildade em Gibeão: O Pedido por Sabedoria e a Dádiva da Prosperidade',
    verse_range: '1-17',
    biblical_text: 'Salomão reúne os líderes da nação diante do antigo Tabernáculo de Moisés em Gibeão e oferece abundantes sacrifícios. Durante a noite, ao ser instruído por Deus a pedir o que desejasse, o jovem rei reconhece a sua pequenez perante o povo numeroso e solicita sabedoria e discernimento para governar retamente. Satisfeito com a ausência de petições egoístas, Deus concede-lhe entendimento sem igual, acrescentando riquezas, honra e prestígio incomparáveis.',
    exposition: 'O início da narrativa crônica enfatiza a continuidade institucional do culto mosaico preservado no altar de bronze em Gibeão. A atitude inicial de Salomão ensina que a verdadeira liderança bíblica é alicerçada na consciência humilde da dependência divina, escolhendo a capacitação ética para servir à comunidade em vez de perseguir vantagens particulares.',
    life_application: 'Busque sabedoria celestial e maturidade moral antes de perseguir metas financeiras ou prestígio social. Quando os seus alvos priorizam o serviço diligente ao próximo e a fidelidade a Deus, o Senhor supre com generosidade todas as necessidades complementares.',
  },
  {
    book: '2 Crônicas',
    chapter: 2,
    section_order: 1,
    section_title: 'A Aliança com Hurão de Tiro e a Mobilização dos Operários para o Templo',
    verse_range: '1-18',
    biblical_text: 'Salomão planeia a construção de uma morada para o nome do Senhor e estabelece termos comerciais com Hurão, rei de Tiro. Solicita madeira de cedro, cipreste e sândalo do Líbano, além de um mestre artesão habilidoso para coordenar os trabalhos com metais e tecidos nobres, organizando dezenas de milhares de carregadores, canteiros e feitores estrangeiros residentes na terra.',
    exposition: 'A diplomacia internacional pacífica demonstra que o projeto do santuário não era um empreendimento de segregação hostil, mas uma obra monumental que atraía o trabalho, as artes e os recursos das nações gentílicas. O reconhecimento da grandeza de Deus pelo rei tiriano ilustra o cumprimento da vocação de Israel como testemunha da soberania do Criador perante os povos vizinhos.',
    life_application: 'Desenvolva relacionamentos de trabalho e parcerias profissionais orientados pela transparência, integridade e respeito recíproco. Utilize competências técnicas de excelência para erigir projetos duradouros que enobreçam a sociedade e glorifiquem a Deus.',
  },
  {
    book: '2 Crônicas',
    chapter: 3,
    section_order: 1,
    section_title: 'A Edificação no Monte Moriá: A Topografia da Redenção e os Querubins de Ouro',
    verse_range: '1-17',
    biblical_text: 'Inicia-se a construção do Templo no monte Moriá, no mesmo local da eira de Ornã onde o Senhor aparecera a Davi. O registo detalha as medidas do pórtico, as paredes forradas com madeira de cipreste e recobertas de ouro puro, pedras preciosas, o Santo dos Santos com os monumentais querubins cujas asas se tocavam de parede a parede, o véu bordado e as colunas Jaquim e Boaz diante da entrada.',
    exposition: 'A localização no monte Moriá conecta teologicamente o Templo ao sacrifício de Abraão com Isaque e à cessação da peste nos dias de Davi, selando o lugar como o epicentro geográfico da expiação graciosa. Os querubins gigantescos e o acabamento em ouro puro expressavam o temor reverente diante da santidade e majestade de Deus.',
    life_application: 'Reconheça que a sua vida espiritual está alicerçada no sacrifício e na misericórdia expiatória concedida por Deus. Dedique o melhor dos seus talentos e recursos para zelar pela pureza interior, lembrando-se de que a comunhão santa é um tesouro inestimável.',
  },
  {
    book: '2 Crônicas',
    chapter: 4,
    section_order: 1,
    section_title: 'Os Utensílios de Bronze e Ouro: A Teologia da Purificação e a Liturgia do Santuário',
    verse_range: '1-22',
    biblical_text: 'O artesão Hurão-Abi funde na planície do Jordão o imenso altar de bronze, o Mar de fundição assentado sobre doze bois voltados para os quatro cantos cardeais, dez lavatórios para lavar as ofertas queimadas, dez candelabros de ouro puro, dez mesas, cem bacias e os átrios. As obras em bronze eram tão volumosas que o seu peso não pôde ser medido.',
    exposition: 'A riqueza de detalhes dos utensílios destaca o princípio de que a aproximação humana do sagrado exige purificação contínua e santidade litúrgica. O Mar de bronze sustentado por doze bois simbolizava a purificação integral de todo o povo, apontando para a necessidade inegociável da lavagem espiritual para todo aquele que deseja servir ao Senhor.',
    life_application: 'Não se aproxime de Deus com ligeireza, desdém ou corações contaminados pela hipocrisia. Consagre-se diariamente, buscando a purificação dos seus pensamentos e atitudes por meio da graça restauradora.',
  },
  {
    book: '2 Crônicas',
    chapter: 5,
    section_order: 1,
    section_title: 'A Introdução da Arca da Aliança e a Nuvem da Glória que Enche a Casa',
    verse_range: '1-14',
    biblical_text: 'Todos os tesouros dedicados por Davi são recolhidos e a Arca da Aliança é transportada solenemente pelos levitas a partir da tenda de Sião para o lugar santíssimo sob as asas dos querubins. Ao unirem-se os cantores e tocadores de trombetas em um só coro de louvor declarando que o Senhor é bom e a Sua misericórdia dura para sempre, uma nuvem densa cobre o Templo, impedindo os ministros de oficiarem por causa da glória manifesta.',
    exposition: 'A entronização da Arca marca a consagração definitiva do edifício: sem a presença da aliança divina contida no testemunho sagrado, as paredes douradas seriam apenas monumento estético vazio. A descida da glória durante o cântico unânime confirma que Deus habita no ambiente onde o Seu povo O adora com harmonia, união fraternal e sincera gratidão.',
    life_application: 'Promova a concórdia e o louvor autêntico na sua comunidade e família. Deus revela a Sua presença marcante onde há reconciliação mútua, propósito unificado e corações prontos para exaltar a Sua fidelidade.',
  },
  {
    book: '2 Crônicas',
    chapter: 6,
    section_order: 1,
    section_title: 'O Púlpito de Bronze e a Oração de Intercessão Sacerdotal de Salomão',
    verse_range: '1-42',
    biblical_text: 'Salomão sobe ao estrado de bronze, ajoelha-se diante de toda a assembleia e ergue as mãos aos céus numa oração intercessória comovente. Afirma que os céus dos céus não podem conter o Criador, suplica misericórdia e perdão para quando o povo errar, orar na seca, na derrota militar, na peste ou no cativeiro, e intercede inclusivamente pelo estrangeiro que clamar em direção àquele Templo.',
    exposition: 'O rei atua como intercessor e pastor da nação, demonstrando uma profunda consciência da fragilidade humana e da natureza condicional da história. A abertura explícita aos gentios estrangeiros no texto expressa a dimensão universalista da bênção divina, que se manifestaria plenamente na redenção de todos os povos por meio de Cristo.',
    life_application: 'Cultive o hábito nobre da oração intercessória, clamando não apenas pelas suas lutas pessoais, mas pelas necessidades, dores e reconciliação das pessoas ao seu redor. Confie que a misericórdia de Deus é acessível a todo coração verdadeiramente quebrantado.',
  },
  {
    book: '2 Crônicas',
    chapter: 7,
    section_order: 1,
    section_title: 'O Fogo do Céu, a Celebração Solene e a Promessa da Cura da Terra',
    verse_range: '1-22',
    biblical_text: 'Assim que Salomão termina a oração, desce fogo do céu consumindo o holocausto, e o povo prostra-se com o rosto em terra louvando a benevolência do Senhor. Após celebrarem a dedicação durante dias e a Festa dos Tabernáculos, Deus surge a Salomão de noite, ratificando que, se o povo se humilhar, orar, buscar a Sua face e converter-se dos seus maus caminhos, Ele perdoará os pecados e sarará a terra, advertindo severamente contra a apostasia idolátrica.',
    exposition: 'A descida do fogo celestial sela a aceitação divina do sacrifício oferecido com integridade. O versículo fundamental de 2 Crónicas 7:14 delineia a matriz do avivamento bíblico: arrependimento concreto, quebrantamento humilde e retorno aos caminhos da retidão como condições necessárias para a restauração espiritual e social de uma comunidade enferma.',
    life_application: 'Abandone o orgulho e as justificações superficiais para as suas falhas. A cura emocional, familiar e espiritual tem início quando você assume a responsabilidade pelas suas atitudes e se volta para Deus com quebrantamento e sinceridade de propósitos.',
  },
  {
    book: '2 Crônicas',
    chapter: 8,
    section_order: 1,
    section_title: 'A Edificação das Cidades Estratégicas, a Ordem Litúrgica e o Comércio em Ofir',
    verse_range: '1-18',
    biblical_text: 'Salomão reconstrói povoados, fortifica cidades-armazéns, guarnições de carros e expande os seus domínios com trabalho tributário regular. Mantém a esposa, filha de Faraó, num palácio à parte por reverência à santidade da Arca, cumpre rigorosamente os turnos sacerdotais e as turmas de cantores e porteiros estabelecidos por Davi, e envia frotas navais mercantes para Ofir com os marinheiros de Hurão, trazendo abundante ouro.',
    exposition: 'O capítulo demonstra equilíbrio entre prudência administrativa, zelo cívico e rigor religioso. O cronista sublinha que o sucesso económico e a segurança das fronteiras de Salomão não foram fruto do acaso militar, mas da fidelidade em manter a ordem litúrgica e o culto ininterrupto instituídos pelo seu pai Davi.',
    life_application: 'Alinhe a gestão dos seus projetos práticos com uma vida disciplinada de devoção e princípios éticos claros. A verdadeira estabilidade manifesta-se quando a ordem espiritual orienta as suas tarefas cotidianas.',
  },
  {
    book: '2 Crônicas',
    chapter: 9,
    section_order: 1,
    section_title: 'A Rainha de Sabá, o Trono de Ouro e Marfim e a Conclusão do Reinado de Salomão',
    verse_range: '1-31',
    biblical_text: 'A rainha de Sabá visita o monarca para testar a sua fama com enigmas difíceis; maravilhada com o entendimento do rei, a elegância do palácio, a ordem do serviço e as ofertas do culto, declara que não lhe haviam contado nem sequer a metade da sua grandeza. O relato conclui registando o trono de marfim revestido de ouro puro, a opulência mercantil de Israel e a morte de Salomão após quarenta anos de liderança em Jerusalém.',
    exposition: 'A visita da soberana oriental atesta o auge do testemunho público da sabedoria de Israel perante os impérios distantes. A omissão das crises e do desvio tardio de Salomão pelo autor das Crónicas cumpre uma função teológica específica: apresentar o modelo ideal da monarquia unificada voltada para a glória do Templo, prefigurando o Reino escatológico do Messias.',
    life_application: 'Deixe que a consistência, a decência e a sensatez do seu testemunho despertem nos outros o respeito e a curiosidade por conhecer a fé que o orienta. Viva com nobreza moral, honrando o nome do Senhor em todas as conversas e realizações.',
  },
];

// Garante que a tabela exista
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

console.log(`\n🎉 Seed de 2 Crônicas 1 a 9 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 2 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
