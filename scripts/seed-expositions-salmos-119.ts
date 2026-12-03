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
    chapter: 119,
    section_order: 1,
    section_title: 'O Monumento Alfabético à Palavra: A Lâmpada para os Pés, o Conforto na Aflição e a Lei no Coração',
    verse_range: '1-176',
    biblical_text: 'O grande poema acróstico percorre as vinte e duas letras do alfabeto hebraico celebrando a excelência da revelação divina através de oito termos fundamentais: lei, testemunhos, preceitos, estatutos, mandamentos, juízos, palavra e promessa; ensina que o jovem purifica o caminho guardando a Palavra no coração para não pecar; confessa que a alma apega-se ao pó mas é vivificada pela Palavra; encontra no sofrimento a escola pedagógica da obediência: "Foi-me bom ter sido afligido, para que aprendesse os teus estatutos"; proclama a clássica certeza: "Lâmpada para os meus pés é tua palavra, e luz para o meu caminho"; deleita-se nos mandamentos mais do que em milhares de ouro e prata; encerra com o comovente clamor da graça: "Desgarrei-me como ovelha perdida; busca o teu servo, pois não me esqueço dos teus mandamentos".',
    exposition: 'O Salmo 119 é a obra-prima teológica e lírica da piedade da Torá. Longe de um legalismo frio ou mecânico, a Lei de Javé é retratada como um relacionamento vivo, fonte de consolo em tempos de dor, lâmpada nas trevas morais da história e guia seguro contra as ilusões do engano. O desfecho com a figura da ovelha desgarrada que implora pelo socorro do Bom Pastor desfaz qualquer pretensão de autossuficiência moral, ensinando que a santidade bíblica depende do resgate soberano e compassivo da graça.',
    life_application: 'Faça da Palavra de Deus o alicerce diário das suas decisões e atitudes. Guarde os ensinamentos bíblicos no íntimo para iluminar seus passos em tempos de dúvida e busque a graça do Bom Pastor quando sentir fraqueza em sua caminhada.'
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

console.log(`\n🎉 Seed de Salmos 119 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
