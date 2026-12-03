import Database from 'better-sqlite3';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbPath = process.env.DB_PATH || path.join(__dirname, '../illumina.db');
const db = new Database(dbPath);

console.log(`📦 Conectado ao banco de dados SQLite em: ${dbPath}`);

// 1. Criar tabela counseling_verse_notes se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS counseling_verse_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse INTEGER NOT NULL,
    title TEXT,
    note TEXT NOT NULL,
    practical_application TEXT,
    UNIQUE(book, chapter, verse)
  );

  CREATE INDEX IF NOT EXISTS idx_counseling_verse_notes_lookup 
    ON counseling_verse_notes(book, chapter, verse);
`);

console.log('✅ Tabela counseling_verse_notes verificada/criada com sucesso.');

// 2. Dados das notas piloto para Gênesis 3
interface VerseNoteSeed {
  book: string;
  chapter: number;
  verse: number;
  title: string;
  note: string;
  practical_application: string;
}

const verseNotes: VerseNoteSeed[] = [
  {
    book: 'Gênesis',
    chapter: 3,
    verse: 9,
    title: 'Onde estás? — O Convite à Consciência',
    note: 'A pergunta divina não busca localização geográfica, mas convite à consciência. Deus não inicia com acusação, mas com um chamado à presença. No cuidado pastoral, o primeiro passo nunca é apontar o dedo, mas criar um ambiente seguro onde a pessoa possa admitir seu estado real.',
    practical_application: 'Ao aconselhar quem cometeu um erro grave, substitua o interrogatório acusatório por perguntas reflexivas que ajudem a pessoa a sair do esconderijo da negação.'
  },
  {
    book: 'Gênesis',
    chapter: 12,
    verse: 12, // Nota: Gênesis 3:12
    title: 'A Mulher que me Deste — O Mecanismo da Transferência de Culpa',
    note: 'Quando o ego se sente ameaçado, o primeiro reflexo humano é culpar o cônjuge e, indiretamente, o próprio Criador. A transferência de culpa adoece as relações conjugais e bloqueia o perdão mútuo.',
    practical_application: 'Ajude o aconselhado a identificar padrões de vitimização. A cura emocional e a reconciliação só começam quando a responsabilidade pessoal é assumida sem subterfúgios.'
  },
  {
    book: 'Gênesis',
    chapter: 3,
    verse: 21,
    title: 'Vestes de Peles — A Suficiência da Cobertura Divina',
    note: 'Folhas de figueira murcham e representam soluções humanas provisórias para encobrir a vergonha; a túnica de pele exigiu um sacrifício. Deus substitui os nossos frágeis remendos de autojustificação pela suficiência da Sua graça.',
    practical_application: 'Mostre à pessoa com sentimentos de indignidade persistente que nenhum esforço próprio pode limpar o passado: a paz vem de aceitar o acolhimento e a cobertura providenciados por Deus.'
  }
];

// Corrigir verse 12 para ter chapter: 3
verseNotes[1].chapter = 3;
verseNotes[1].verse = 12;

const checkVerseNote = db.prepare('SELECT id FROM counseling_verse_notes WHERE book = ? AND chapter = ? AND verse = ?');
const insertVerseNote = db.prepare(`
  INSERT INTO counseling_verse_notes (book, chapter, verse, title, note, practical_application)
  VALUES (@book, @chapter, @verse, @title, @note, @practical_application)
`);
const updateVerseNote = db.prepare(`
  UPDATE counseling_verse_notes
  SET title = @title, note = @note, practical_application = @practical_application
  WHERE id = @id
`);

const seedVerseNotesTx = db.transaction(() => {
  for (const item of verseNotes) {
    const existing = checkVerseNote.get(item.book, item.chapter, item.verse) as { id: number } | undefined;
    if (existing) {
      updateVerseNote.run({ ...item, id: existing.id });
      console.log(`🔄 Nota atualizada: ${item.book} ${item.chapter}:${item.verse} - ${item.title}`);
    } else {
      insertVerseNote.run(item);
      console.log(`✨ Nova nota inserida: ${item.book} ${item.chapter}:${item.verse} - ${item.title}`);
    }
  }
});

seedVerseNotesTx();

const total = db.prepare('SELECT COUNT(*) as count FROM counseling_verse_notes').get() as { count: number };
console.log(`\n🎉 Seed de Notas de Aconselhamento por Versículo concluído com sucesso!`);
console.log(`📝 Total de Notas Cadastradas: ${total.count}`);
