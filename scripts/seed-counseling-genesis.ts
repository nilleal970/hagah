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

// 1. Criar tabela counseling_studies se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS counseling_studies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    theme TEXT NOT NULL,
    category TEXT NOT NULL,
    pain_diagnosis TEXT NOT NULL,
    biblical_counsel TEXT NOT NULL,
    pastoral_steps TEXT NOT NULL,
    guided_prayer TEXT NOT NULL,
    UNIQUE(book, chapter)
  );

  CREATE INDEX IF NOT EXISTS idx_counseling_studies_lookup 
    ON counseling_studies(book, chapter);

  CREATE INDEX IF NOT EXISTS idx_counseling_studies_category 
    ON counseling_studies(category);
`);

console.log('✅ Tabela counseling_studies verificada/criada com sucesso.');

// 2. Dados dos estudos canônicos de Gênesis
interface CounselingStudySeed {
  book: string;
  chapter: number;
  theme: string;
  category: string;
  pain_diagnosis: string;
  biblical_counsel: string;
  pastoral_steps: string[];
  guided_prayer: string;
}

const studies: CounselingStudySeed[] = [
  {
    book: 'Gênesis',
    chapter: 1,
    theme: 'Caos Emocional, Vazio Interior e o Poder da Palavra Recriadora',
    category: 'Propósito & Identidade',
    pain_diagnosis: 'A sensação de desordem, desorientação e vazio na alma diante de crises onde nada parece fazer sentido.',
    biblical_counsel: 'Deus não abandona o cenário caótico; Seu Espírito paira sobre o abismo e Sua Palavra traz luz e ordem ao caos. A restauração começa quando permitimos que a voz divina defina nossa identidade sobre a confusão.',
    pastoral_steps: [
      'Identifique os pensamentos caóticos que têm gerado ansiedade e verbalize-os com honestidade diante de Deus.',
      'Declare a Palavra de Deus sobre as áreas confusas da sua vida em vez de focar no tamanho da crise.',
      'Dê pequenos passos de ordem na rotina diária como reflexo da clareza espiritual.'
    ],
    guided_prayer: 'Senhor Deus, traz a Tua luz sobre as áreas confusas e desordenadas da minha vida. Que o Teu Santo Espírito traga paz e alinhamento onde hoje há vazio. Em nome de Jesus, amém.'
  },
  {
    book: 'Gênesis',
    chapter: 2,
    theme: 'Solidão, Conexão Humana e o Cuidado no Descanso',
    category: 'Relacionamentos & Família',
    pain_diagnosis: 'O isolamento relacional e a exaustão por autossuficiência. Reconhecer que não fomos feitos para carregar a existência sozinhos.',
    biblical_counsel: 'O próprio Criador declara que "não é bom que o homem esteja só" e institui o descanso sagrado (Shabbat). A vulnerabilidade saudável e a comunhão mútua são remédios divinos contra o esgotamento.',
    pastoral_steps: [
      'Avalie se o seu ritmo de trabalho ou ministério está a roubar o seu descanso físico e espiritual.',
      'Procure intencionalmente conexões profundas e amizades seguras onde possa ser autêntico.',
      'Pratique o descanso sabático regular sem culpa, confiando na providência divina.'
    ],
    guided_prayer: 'Pai celestial, ensina-me a descansar na Tua providência e a valorizar os laços de comunhão que colocaste ao meu redor. Livra-me do orgulho da autossuficiência. Amém.'
  },
  {
    book: 'Gênesis',
    chapter: 3,
    theme: 'Culpa, Vergonha e a Tendência ao Isolamento',
    category: 'Emoções & Culpa',
    pain_diagnosis: 'Ao falhar, a tendência imediata é esconder-se de Deus, transferir responsabilidades e usar recursos humanos passageiros para mascarar a vergonha.',
    biblical_counsel: 'Deus toma a iniciativa de procurar o ser humano na viração do dia ("Onde estás?"). Ele não ignora o erro, mas substitui as frágeis folhas de figueira por vestes de peles, demonstrando que a graça providencia cobertura definitiva onde a autojustificação falha.',
    pastoral_steps: [
      'Identifique se está a fugir de Deus ou a justificar erros por medo de punição.',
      'Troque a vergonha paralisante pelo arrependimento restaurador, acolhendo o perdão da cruz.',
      'Pratique a confissão honesta: ser encontrado em fraqueza diante de Deus é o ponto de partida da cura.'
    ],
    guided_prayer: 'Senhor, perdoa as vezes em que tentei me esconder de Ti por medo ou vergonha. Não quero correr de Ti, mas correr para os Teus braços de graça e acolhimento. Amém.'
  },
  {
    book: 'Gênesis',
    chapter: 4,
    theme: 'Comparação, Inveja e a Gestão da Raiva',
    category: 'Emoções & Culpa',
    pain_diagnosis: 'O ressentimento silencioso que surge da comparação com os outros, degenerando em amargura e hostilidade.',
    biblical_counsel: 'Deus adverte Caim carinhosamente antes da tragédia: "O pecado jaz à porta, mas cumpre a ti dominá-lo". Emoções tóxicas precisam ser confessadas na raiz antes que se transformem em atitudes destrutivas.',
    pastoral_steps: [
      'Reconheça sentimentos de inveja ou injustiça percebida antes que endureçam o seu coração.',
      'Lembre-se de que a sua aceitação diante de Deus depende de um coração sincero, não de rivalidades humanas.',
      'Leve a raiva e a frustração imediatamente ao altar da oração para que sejam desarmadas.'
    ],
    guided_prayer: 'Guarda o meu coração de toda amargura, comparação e ira, Senhor. Que eu encontre plena satisfação no Teu amor e consiga abençoar sinceramente o meu próximo. Amém.'
  }
];

const checkStudy = db.prepare('SELECT id FROM counseling_studies WHERE book = ? AND chapter = ?');
const insertStudy = db.prepare(`
  INSERT INTO counseling_studies (book, chapter, theme, category, pain_diagnosis, biblical_counsel, pastoral_steps, guided_prayer)
  VALUES (@book, @chapter, @theme, @category, @pain_diagnosis, @biblical_counsel, @pastoral_steps, @guided_prayer)
`);
const updateStudy = db.prepare(`
  UPDATE counseling_studies
  SET theme = @theme, category = @category, pain_diagnosis = @pain_diagnosis,
      biblical_counsel = @biblical_counsel, pastoral_steps = @pastoral_steps,
      guided_prayer = @guided_prayer
  WHERE id = @id
`);

const seedCounselingTx = db.transaction(() => {
  for (const item of studies) {
    const existing = checkStudy.get(item.book, item.chapter) as { id: number } | undefined;
    const payload = {
      book: item.book,
      chapter: item.chapter,
      theme: item.theme,
      category: item.category,
      pain_diagnosis: item.pain_diagnosis,
      biblical_counsel: item.biblical_counsel,
      pastoral_steps: JSON.stringify(item.pastoral_steps),
      guided_prayer: item.guided_prayer
    };

    if (existing) {
      updateStudy.run({ ...payload, id: existing.id });
      console.log(`🔄 Estudo atualizado: ${item.book} ${item.chapter} - ${item.theme}`);
    } else {
      insertStudy.run(payload);
      console.log(`✨ Novo estudo inserido: ${item.book} ${item.chapter} - ${item.theme}`);
    }
  }
});

seedCounselingTx();

const total = db.prepare('SELECT COUNT(*) as count FROM counseling_studies').get() as { count: number };
console.log(`\n🎉 Seed de Aconselhamento Bíblico concluído com sucesso!`);
console.log(`📖 Total de Estudos de Aconselhamento: ${total.count}`);
