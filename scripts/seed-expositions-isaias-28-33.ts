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
    book: 'Isaías',
    chapter: 28,
    section_order: 1,
    section_title: 'A Coroa Soberba de Efraim e a Pedra Angular em Sião: O Pacto com a Morte e a Sabedoria do Lavrador',
    verse_range: '1-29',
    biblical_text: 'Pronuncia advertência contra a soberba e a embriaguez dos líderes de Efraim, cuja flor gloriosa murchará sob a tempestade implacável enviada pelo Senhor; sacerdotes e profetas de Jerusalém cambaleiam pelo vinho e zombam da instrução paciente de Deus como balbucio infantil; o Senhor contrapõe a ilusão de um falso pacto com a morte firmando em Sião uma pedra fundamental, testada, angular e preciosa, onde quem crê não se apressa em desespero; a saraiva varrerá o refúgio das mentiras e as águas inundarão o esconderijo falso; ensina a parábola do lavrador que não passa o tempo todo arando, mas semeia com discernimento e debulha com moderação cada espécie de semente, pois esse conhecimento procede do Senhor dos Exércitos, maravilhoso em conselho e grandioso em sabedoria.',
    exposition: 'Isaías 28 denuncia a irresponsabilidade da liderança entorpecida que tenta escapar de crises geopolíticas através de tratados diplomáticos cínicos (\'pacto com a morte\'). Em oposição aos alicerces humanos frágeis, Deus estabelece o fundamento inabalável da fé na rocha messiânica de Sião, ilustrando com a parábola agrícola que os juízos divinos são pedagógicos, medidos e orientados para produzir colheita justa.',
    life_application: 'Firme suas escolhas sobre a sólida verdade de Deus e não sobre soluções ilusórias ou atalhos morais no momento da aflição. Confie na sabedoria do Criador para conduzir e cultivar a sua vida com paciência e propósito.',
  },
  {
    book: 'Isaías',
    chapter: 29,
    section_order: 1,
    section_title: 'O Cerco Súbito a Ariel e a Cegueira do Livro Selado: O Culto Formal e a Restauração dos Humildes',
    verse_range: '1-24',
    biblical_text: 'Advertência contra Ariel, a cidade onde Davi acampou; o Senhor permite o cerco que rebaixa Jerusalém ao pó, mas num instante repentino a multidão dos inimigos invasores torna-se como palha soprada e sonho que se desfaz ao despertar do faminto; denuncia o torpor espiritual de magistrados e profetas para quem a revelação tornou-se incompreensível como palavras de um livro selado ou inacessível ao analfabeto; o Senhor expõe a hipocrisia da adoração meramente externa: \'Este povo se aproxima de mim com a boca e me honra com os lábios, mas o seu coração está longe de mim\'; Deus promete operar obras maravilhosas desfazendo a astúcia dos falsos sábios, de modo que os surdos ouvirão a mensagem, os cegos enxergarão e os humildes encontrarão profunda alegria no Santo de Israel.',
    exposition: 'O capítulo 29 expõe o perigo do ritualismo mecânico e da alienação hermenêutica. A verdadeira cegueira espiritual não procede de deficiência intelectual, mas da dissociação deliberada entre o discurso religioso dos lábios e a sinceridade interior da fé, culminando na ação graciosa de Deus que subverte a sabedoria autossuficiente para libertar os pequeninos.',
    life_application: 'Zele para que a sua espiritualidade seja genuína, vinda do íntimo da alma e refletida em atitudes sinceras. Aproxime-se de Deus com humildade e coração aberto para aprender a Sua Palavra, rejeitando qualquer hipocrisia nas relações diárias.',
  },
  {
    book: 'Isaías',
    chapter: 30,
    section_order: 1,
    section_title: 'A Ilusão da Aliança com o Egito e o Valor da Tranquilidade: O Descanso que Salva e o Pão da Adversidade',
    verse_range: '1-33',
    biblical_text: 'Advertência contra os filhos rebeldes que tramam conselhos sem a orientação do Espírito divino e enviam riquezas pelo deserto para buscar abrigo à sombra do Egito, que nada poderá fazer senão trazer vergonha e opróbrio sob o nome de Raabe-Inação; o povo exige dos videntes visões ilusórias e palavras suaves, pedindo que afastem de seus ouvidos o Santo de Israel; o Senhor declara o princípio fundamental de salvação: \'No voltar-se e no descansar está a vossa salvação; na tranquilidade e na confiança reside a vossa força\', mas eles preferiram fugir sobre cavalos velozes; apesar da obstinação, o Senhor espera com paciência para ter compaixão e derrama chuvas de restauração sobre o povo após o tempo de aflição, guiando seus passos pelo bom caminho enquanto consome o invasor assírio ao som de harpas e cânticos de vitória.',
    exposition: 'Isaías 30 formula um dos manifestos mais célebres de toda a Escritura sobre a quietude espiritual e a dependência exclusiva da graça. A urgência ansiosa em mobilizar recursos humanos externos contrasta com o convite divino ao recolhimento, à serenidade e à oração reflexiva, revelando a paciência de Deus que aguarda o momento propício para acolher e orientar Seus filhos com sabedoria.',
    life_application: 'Não permita que a ansiedade ou o desespero empurrem você para decisões precipitadas e contrárias à retidão. Pratique o descanso, a oração e a serenidade diante das pressões cotidianas, confiando que Deus conduz os seus passos e renova as suas forças.',
  },
  {
    book: 'Isaías',
    chapter: 31,
    section_order: 1,
    section_title: 'O Amparo nos Cavalos e o Rugido do Leão Celeste: A Fragilidade da Carne e a Proteção Alada sobre Sião',
    verse_range: '1-9',
    biblical_text: 'Advertência contra os que descem ao Egito em busca de socorro militar, apoiando-se na multiplicidade de carros e na força de cavaleiros vigorosos sem atentar para o Santo de Israel nem buscar ao Senhor; lembra que os egípcios são seres humanos mortais e não deuses, e os seus cavalos carne frágil e não espírito; quando o Senhor estender Sua mão, tanto o ajudador quanto o ajudado tropeçarão e cairão juntos; compara o zelo protetor do Senhor dos Exércitos sobre o monte Sião ao leão feroz que não se intimida pelo clamor de pastores e às aves que voam sobre o ninho, guardando, livrando e salvando a cidade; apela a que os filhos de Israel retornem Àquele contra quem se rebelaram, rejeitando os ídolos de ouro e prata, pois o assírio cairá pela espada que não procede de mão humana.',
    exposition: 'O capítulo 31 coloca em contraste ontológico a carne mortal e o Espírito imortal, desmascarando a dependência psicológica em forças materiais tangíveis. As duas célebres metáforas da proteção divina (a coragem inabalável do leão e o afeto protetor das asas paternais) ilustram o vigor e a ternura com que o Todo-Poderoso resguarda a comunidade que confia plenamente em Sua palavra.',
    life_application: 'Lembre-se de que nenhum poder ou recurso terreno possui autoridade superior à de Deus. Desfaça-se de apegos e falsas seguranças, confiando plenamente na proteção atenta e amorosa do Senhor sobre a sua família e seus caminhos.',
  },
  {
    book: 'Isaías',
    chapter: 32,
    section_order: 1,
    section_title: 'O Reinado da Retidão e a Derrama do Espírito do Alto: O Fim da Tolice e a Paz Fruto da Justiça',
    verse_range: '1-20',
    biblical_text: 'Proclama o advento de um Rei que governará com justiça e de governantes que exercerão o poder com equidade; cada um deles funcionará como esconderijo contra o vento, abrigo contra a tempestade e como ribeiros de águas em terras áridas; os olhos dos que enxergam não ficarão ofuscados e o coração dos precipitados aprenderá o conhecimento; o tolo não mais será chamado nobre nem o trapaceiro tido por honrado, pois as máscaras da insensatez e da maldade serão retiradas; adverte as mulheres acomodadas e despreocupadas sobre a desolação das vinhas festivas até que o Espírito seja derramado do alto sobre o povo; a presença do Espírito transformará o deserto em pomar fértil, onde habitarão o direito e a verdade; declara que o efeito da justiça será a paz, e o fruto da retidão repouso e segurança para sempre em moradas tranquilas.',
    exposition: 'Isaías 32 associa diretamente o governo justo, a estabilidade social e a renovação da terra ao derramamento do Espírito de Deus. O capítulo estabelece que a verdadeira paz (shalom) é fruto inseparável da justiça (Is 32:17), expondo a fragilidade de promessas humanas vazias e revelando que a segurança duradoura só floresce sob a liderança divina.',
    life_application: 'Exerça discernimento honesto para valorizar o caráter real das pessoas além de títulos ou aparências exteriores. Busque a renovação diária do Espírito de Deus e promova atitudes justas em seu lar e trabalho, semeando a tranquilidade e a segurança que nascem da retidão.',
  },
  {
    book: 'Isaías',
    chapter: 33,
    section_order: 1,
    section_title: 'O Destruidor Desfeito e o Rei na Sua Beleza: O Fogo Purificador e a Cidade de Tendas Inabaláveis',
    verse_range: '1-24',
    biblical_text: 'Advertência contra o espoliador e traidor implacável que destrói sem ter sido destruído, profetizando que ao cessar de devastar ele mesmo será assolado; a comunidade clama com fé pedindo a graça e a força matutina do Senhor nos momentos de tribulação; os valentes choram do lado de fora e os embaixadores da paz lamentam a ruptura dos acordos pelo invasor que despreza tratados; o Senhor ergue-se em Sua majestade soberana para queimar como espinhos os planos dos opressores; indaga quem poderá habitar com o fogo consumidor e as chamas eternas, respondendo que é aquele que anda em retidão, fala a verdade, recusa lucros de opressão, tapa os ouvidos a projetos violentos e fecha os olhos para não contemplar o mal; este habitará nas alturas e seu pão e águas serão certos; os olhos dos fiéis contemplarão o Rei na Sua formosura e verão uma terra de amplos horizontes, uma Jerusalém estável cujas estacas jamais serão arrancadas e onde ninguém dirá: \'Estou doente\', pois o povo terá sua iniquidade perdoada.',
    exposition: 'Isaías 33 conclui o ciclo dos Seis Ais retratando o triunfo escatológico da santidade de Deus sobre os impérios predatórios. As exigências morais para subsistir perante a presença divina conectam-se à liturgia dos portais de Sião, culminando na visão beatífica do Rei glorioso e na promessa de cura integral e redenção perpétua para a comunidade reconciliada.',
    life_application: 'Mantenha seus ouvidos e olhos protegidos contra a malícia, a corrupção e os ganhos injustos. Cultive a integridade no falar e no agir, vivendo na presença de Deus com a expectativa serena da paz, da saúde moral e do perdão que Ele graciosamente concede.',
  },
];

// 2. Criação da Tabela e Índices (caso não existam)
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
  WHERE (book = 'Isaías' OR book = 'Isaias') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Isaías 28 a 33 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
