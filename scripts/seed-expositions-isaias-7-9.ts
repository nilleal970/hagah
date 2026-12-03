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
    chapter: 7,
    section_order: 1,
    section_title: 'O Sinal de Emanuel e a Crise Siro-Efraimita: A Incredulidade de Acaz e o Deus Conosco',
    verse_range: '1-25',
    biblical_text: 'Durante o reinado de Acaz, a aliança entre a Síria e Israel marcha contra Jerusalém, fazendo o coração do rei tremer; o Senhor envia Isaías com Sear-Jasube ao encontro de Acaz, orientando-o a manter a calma e não temer aqueles tições fumegantes; Deus convida o monarca a pedir um sinal profundo ou alto, mas Acaz recusa sob falso pretexto religioso; o Senhor concede o sinal: a virgem conceberá, dará à luz um filho e chamará o seu nome Emanuel; adverte que a terra temida será assolada, mas a Assíria devastará Judá como enxame invasor.',
    exposition: 'Isaías 7 expõe o confronto entre a segurança pragmática em alianças geopolíticas humanas e a confiança na aliança de Deus. A recusa hipócrita de Acaz em pedir o sinal culmina na grande profecia messiânica de Emanuel, demonstrando que a redenção de Deus ultrapassa o medo histórico imediato para inaugurar a presença redentora e definitiva do Senhor entre o Seu povo.',
    life_application: 'Não recorra a soluções apressadas ou alianças duvidosas nos momentos de pressão. Firme sua fé na presença de Deus, lembrando-se de que o Senhor está com você em meio a qualquer adversidade.',
  },
  {
    book: 'Isaías',
    chapter: 8,
    section_order: 1,
    section_title: 'Maher-Salal-Has-Baz e as Águas de Siloé: A Pedra de Tropeço e o Santuário dos Fiéis',
    verse_range: '1-22',
    biblical_text: 'Isaías recebe a ordem de escrever em uma grande tabuinha o nome Maher-Salal-Has-Baz, designando o despojo iminente da Síria e de Samaria pela Assíria; por ter o povo rejeitado as águas calmas de Siloé para festejar alianças humanas, o rio Eufrates transbordará inundando Judá até o pescoço; contudo, a terra pertence a Emanuel e os planos dos povos serão desfeitos; Deus adverte o profeta a não andar pelo caminho do povo nem temer o que eles temem, mas santificar o Senhor dos Exércitos, que será tanto santuário protetor quanto pedra de tropeço para as duas casas de Israel.',
    exposition: 'O capítulo 8 aprofunda a teologia do discernimento espiritual durante o colapso nacional. A contraposição entre o ribeiro manso de Siloé e as torrentes avassaladoras do império assírio ilustra a ilusão de buscar salvação na força mundana; o próprio Deus torna-se refúgio para quem O teme ou rocha de tropeço para os que confiam em superstições e conspirações humanas.',
    life_application: 'Não adote o medo nem os métodos mundanos ao enfrentar tempos de incerteza social ou profissional. Consagre suas decisões a Deus, fazendo da presença dEle o seu santuário seguro e a referência definitiva para os seus passos.',
  },
  {
    book: 'Isaías',
    chapter: 9,
    section_order: 1,
    section_title: 'O Povo que Andava em Trevas e o Príncipe da Paz: O Fim do Jugo e o Braço Divino Estendido',
    verse_range: '1-21',
    biblical_text: 'A terra de Zebulom e Naftali, outrora humilhada na Galileia dos gentios, contempla uma grande luz raiando sobre os que habitavam na sombra da morte; o jugo da opressão e a vara do feitor são quebrados como no dia de Midiã; proclama o nascimento do Rei: um menino nos nasceu, um filho se nos deu, cujo governo está sobre Seus ombros e o Seu nome é Maravilhoso Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz; da ampliação do Seu governo e da Sua paz não haverá fim sobre o trono de Davi; a segunda parte denuncia a soberba impenitente de Efraim, advertindo que o braço do juízo de Deus permanece estendido.',
    exposition: 'Isaías 9 é uma das cúpulas poéticas e cristológicas do Antigo Testamento. A proclamação do nascimento da Criança régia redefine o poder: a paz não é imposta por massacres militares imperiais, mas instaurada pelo governo gracioso e eterno de um monarca investido de atributos divinos, governando em retidão perpétua.',
    life_application: 'Coloque sua esperança no governo do Príncipe da Paz. Deixe que o conselho de Deus direcione suas escolhas familiares, profissionais e emocionais, cultivando atitudes de justiça e reconciliação onde houver desarmonia.',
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

console.log(`\n🎉 Seed de Isaías 7 a 9 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
