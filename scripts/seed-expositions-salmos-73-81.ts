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
    book: 'Salmos',
    chapter: 73,
    section_order: 1,
    section_title: 'A Crise da Inveja e a Visão no Santuário: O Escorregão Evitado e a Porção Eterna',
    verse_range: '1-28',
    biblical_text: 'Asafe confessa que quase resvalou seus pés ao invejar a prosperidade e arrogância dos ímpios, que parecem não ter dores na morte e ostentam soberba como colar; sentiu que em vão purificara o coração, sendo açoitado a cada manhã; o nó existencial desfez-se quando entrou no santuário de Deus e compreendeu o fim deles em terrenos escorregadios; reconhece sua insensatez anterior, afirmando que Deus é a fortaleza do seu coração e sua herança perpétua.',
    exposition: 'O Salmo 73 abre o Livro III confrontando a crise da teodiceia: a aparente vantagem do cinismo materialista sobre a piedade ética. O santuário atua como lente escatológica que recalibra o olhar de Asafe, revelando que a posse de Deus é infinitamente superior a qualquer ganho efêmero dos soberbos.',
    life_application: 'Não meça o valor da integridade pelas aparências materiais ou facilidades temporárias de quem vive longe dos princípios divinos. Entre na presença de Deus e lembre-se de que o Senhor é a porção verdadeira e duradoura da sua vida.'
  },
  {
    book: 'Salmos',
    chapter: 74,
    section_order: 1,
    section_title: 'O Lamento pelo Santuário Desolado: Machados na Madeira Sagrada e o Apelo à Aliança',
    verse_range: '1-23',
    biblical_text: 'A assembleia suplica a Deus por que fumega Sua ira contra as ovelhas do Seu pasto; pede que se lembre da congregação adquirida na antiguidade; descreve os inimigos destruindo as portas entalhadas com machados, ateando fogo ao santuário e queimando todas as sinagogas da terra; sem sinais ou profetas, Asafe apela ao Criador que partiu o mar, esmagou as cabeças dos monstros marinhos e estabeleceu as estações, rogando que proteja a vida da Sua rola e se lembre do pacto.',
    exposition: 'O Salmo 74 expressa a dor comunitária perante a profanação babilônica do Templo de Jerusalém. A recordação da vitória criacional de Deus sobre o caos primal fundamenta o clamor presente: o Deus que governa o sol e as fronteiras da terra é instado a intervir em favor dos oprimidos que levam o Seu testemunho.',
    life_application: 'Em momentos de crise profunda ou perdas coletivas dolorosas, recorra às promessas eternas de Deus. Confie no Criador que sustenta o cosmos e clame para que Ele manifeste Sua graça e restauração.'
  },
  {
    book: 'Salmos',
    chapter: 75,
    section_order: 1,
    section_title: 'O Tribunal no Tempo Determinado: O Cálice de Juízo e a Exaltação Soberana',
    verse_range: '1-10',
    biblical_text: 'A congregação rende graças declarando que o nome de Deus está perto pelas Suas maravilhas; Deus intervém anunciando que julgará com equidade no tempo determinado, sustentando os pilares da terra mesmo quando esta vacilar; adverte os arrogantes a não levantarem o chifre contra o céu; proclama que a exaltação não procede do oriente, ocidente ou deserto, mas do Senhor, que abate um e ergue outro; na Sua mão há um cálice de vinho espumante que os ímpios beberão até as fezes.',
    exposition: 'O Salmo 75 é um oráculo profético contra a soberba política dos impérios da terra. A declaração de que a promoção não advém dos pontos cardeais terrenos desmistifica as pretensões de autonomia humana, estabelecendo que a história se subordina estritamente à agenda soberana do Juiz universal.',
    life_application: 'Não confie no orgulho próprio nem busque reconhecimento a qualquer custo. Conduza sua vida com humildade, sabendo que a verdadeira honra e a sustentação dos seus dias vêm unicamente das mãos do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 76,
    section_order: 1,
    section_title: 'O Deus Conhecido em Judá: O Quebrantamento das Armas e o Furor Humano que Redunda em Louvor',
    verse_range: '1-12',
    biblical_text: 'Deus é conhecido em Judá e Seu nome é grande em Israel; Seu tabernáculo está em Salém e Sua morada em Sião; ali quebrou os arcos flamejantes, os escudos, as espadas e a batalha; descreve a majestade assombrosa do Senhor que despoja os valentes, os quais adormecem em sono profundo sem poder mover as mãos perante a Sua repreensão; o furor do homem reverte em Seu louvor; conclama os povos a cumprirem votos perante o Deus que ceifa o espírito dos príncipes.',
    exposition: 'O Salmo 76 é um hino de libertação histórica (associado ao livramento contra Senaqueribe) que exalta a invencibilidade do santuário de Sião. A afirmação teológica de que até "a cólera do homem redunda em louvor a Deus" revela o controle providencial que faz a oposição humana cooperar involuntariamente com os desígnios soberanos.',
    life_application: 'Descanse na certeza de que nenhuma oposição ou hostilidade humana pode anular os propósitos de Deus. O Senhor tem poder para desarmar conflitos e transformar até momentos de tensão em vitória e testemunho da Sua fidelidade.'
  },
  {
    book: 'Salmos',
    chapter: 77,
    section_order: 1,
    section_title: 'A Noite da Angústia e a Meditação no Passado: As Pegadas de Deus nas Águas Profundas',
    verse_range: '1-20',
    biblical_text: 'Asafe clama em alta voz na noite de tribulação sem encontrar consolo na sua alma; questiona se o Senhor o rejeitou para sempre e se a Sua promessa falhou por todas as gerações; reconhece que essa queixa é sua própria fraqueza e decide recordar as obras de Javé desde os tempos antigos; medita na redenção do povo do Egito com águas que tremeram, nuvens que despejaram chuvas, relâmpagos e terremotos no Mar Vermelho: "Pelo mar foi o teu caminho, e as tuas veredas pelas grandes águas, e as tuas pegadas não foram conhecidas", guiando o povo como rebanho por Moisés e Arão.',
    exposition: 'O Salmo 77 ensina a transição da depressão ruminante para a memória pedagógica da redenção. As "pegadas invisíveis" de Deus no leito do mar recordam que a ação divina na história opera com frequência além da percepção visual direta, exigindo confiança na condução pastoral da providência.',
    life_application: 'Quando pensamentos de desânimo tentarem assaltar sua mente, combata a angústia trazendo à memória as intervenções e misericórdias passadas de Deus. Lembre-se de que Ele continua guiando seus passos com cuidado paternal, mesmo em caminhos desconhecidos.'
  },
  {
    book: 'Salmos',
    chapter: 78,
    section_order: 1,
    section_title: 'A Grande Parábola Histórica: A Inconstância de Efraim, os Prodígios no Deserto e a Escolha de Davi',
    verse_range: '1-72',
    biblical_text: 'O poema convoca o povo a ouvir a instrução e transmiti-la aos filhos para que ponham a confiança em Deus e não esqueçam Suas obras; recorda a infidelidade dos filhos de Efraim que recuaram no combate; narra os prodígios no Egito, o mar fendido, a nuvem guia e a rocha partida no deserto; apesar da água abundante e do maná enviado dos céus, o povo tentou a Deus no coração e falou contra Ele; Deus feriu a incredulidade mas usou de compaixão; rejeitou a tenda de José, mas escolheu a tribo de Judá, o monte Sião e tirou Davi detrás das ovelhas para pastorear o povo com integridade de coração e perícia de mãos.',
    exposition: 'O Salmo 78 é uma narrativa didática extensa que contrasta a paciência restauradora de Deus com a obstinada amnésia espiritual humana. A transição final de Siló para Sião e do sacerdócio em declínio para a monarquia davídica ilustra o propósito gracioso de Deus em estabelecer um governo justo alicerçado em "integridade de coração e habilidade técnica".',
    life_application: 'Ensine às novas gerações os princípios da fé e o valor da gratidão. Busque aliar caráter íntegro a competência diligente em tudo o que fizer, tornando-se um líder e colaborador confiável onde atuar.'
  },
  {
    book: 'Salmos',
    chapter: 79,
    section_order: 1,
    section_title: 'A Oração perante o Sangue Derramado: O Opróbrio dos Vizinhos e o Rebanho Agradecido',
    verse_range: '1-13',
    biblical_text: 'Asafe lamenta a invasão gentílica na herança divina, a profanação do santo templo e a redução de Jerusalém a escombros; corpos dos servos foram dados por pasto às aves e o sangue correu como água ao redor da cidade sem quem sepultasse; o povo tornou-se escárnio e zombaria dos vizinhos; indaga até quando durará o ardor do zelo de Deus; roga para que o Senhor não se lembre das iniquidades dos antepassados, mas venha ao encontro com compaixão célere; pede que os gemidos dos presos cheguem à Sua presença; promete louvor perpétuo como ovelhas do Seu pasto.',
    exposition: 'O Salmo 79 aborda o escândalo da dor nacional e a vulnerabilidade social dos remanescentes perante o deboche das nações limítrofes. O apelo apoia-se no princípio pactual da honra do nome divino: libertar o povo frágil e perdoar seus pecados é o meio pelo qual o Senhor demonstra a todas as nações Sua compaixão e fidelidade incondicional.',
    life_application: 'Não se desespere diante de perdas materiais ou humilhações públicas temporárias. Clame pela misericórdia restauradora de Deus, confiando que Ele acolhe o clamor dos abatidos e renova a esperança dos Seus servos.'
  },
  {
    book: 'Salmos',
    chapter: 80,
    section_order: 1,
    section_title: 'O Pastor de Israel e a Videira do Egito: A Face Radiante e o Homem da Tua Destra',
    verse_range: '1-19',
    biblical_text: 'O salmista implora ao Pastor de Israel que conduz José como rebanho e resplandece entre os querubins; clama com o solene refrão triplo: "Restaura-nos, ó Deus; faze resplandecer o teu rosto, e seremos salvos"; descreve Israel como uma videira preciosa arrancada do Egito e plantada na terra, cujos ramos cobriram montes, mas cujas cercas foram rompidas para que os animais da floresta a devorassem; suplica que Deus visite essa vinha e fortaleça o homem da Sua destra, prometendo não se apartar dEle.',
    exposition: 'O Salmo 80 une a imagem pastoral à metáfora bíblica da videira tratada com carinho no solo da promessa. O pedido para que o "rosto resplandeça" ecoa a bênção sacerdotal, enquanto a súplica em favor do "homem da tua destra" transcende o governante histórico para anunciar profeticamente a proteção concedida ao Messias que sustenta o povo.',
    life_application: 'Busque a restauração espiritual que emana da comunhão com Deus. Permita que a luz da presença do Senhor afaste o desânimo e renove os seus propósitos, mantendo-se firme no caminho da fidelidade.'
  },
  {
    book: 'Salmos',
    chapter: 81,
    section_order: 1,
    section_title: 'O Cântico da Lua Nova: O Shofar Festivo, o Mel da Rocha e a Advertência à Desobediência',
    verse_range: '1-16',
    biblical_text: 'A assembleia é conclamada a cantar com alegria a Deus, nossa força, tocando tambores, saltérios e a harpa suave, soando o shofar na lua nova e no dia da festa solene; o Senhor lembra como aliviou os ombros do povo da carga de tijolos do Egito e os atendeu no esconderijo do trovão; exorta a nação a não ter deuses estranhos, prometendo fartar a boca que se abrir com fé; lamenta com ternura paternal: "Ah! se o meu povo me escutasse e andasse nos meus caminhos!"; assegura que derrotaria os inimigos e sustentaria o povo com o melhor do trigo e o mel da rocha.',
    exposition: 'O Salmo 81 é uma liturgia festiva (associada à Festa dos Tabernáculos e Trombetas) onde a celebração alegre dá lugar a uma interpelação oracular comovente. O lamento divino ("Ah! se o meu povo me escutasse") revela o coração de um Deus que Se entristece com a autossuficiência do homem e que deseja fartar os Seus filhos com fartura e sustento de vida.',
    life_application: 'Abra o seu coração para ouvir com prontidão a instrução de Deus e obedecer aos Seus mandamentos. Afaste qualquer distração idólatra da sua vida e desfrute da abundância e provisão que o Senhor tem reservado para os Seus filhos.'
  }
];

// Garante que a tabela e índices existam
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
  WHERE book = 'Salmos' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Salmos'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Salmos' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Salmos 73 a 81 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
