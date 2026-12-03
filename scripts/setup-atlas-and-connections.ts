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

// 1. Criar tabela biblical_locations
db.exec(`
  CREATE TABLE IF NOT EXISTS biblical_locations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    ancient_name TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    era TEXT,
    description TEXT,
    key_verses TEXT
  );
`);

// 2. Criar tabela cross_references
db.exec(`
  CREATE TABLE IF NOT EXISTS cross_references (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_book TEXT NOT NULL,
    source_chapter INTEGER NOT NULL,
    source_verse INTEGER NOT NULL,
    target_book TEXT NOT NULL,
    target_chapter INTEGER NOT NULL,
    target_verse INTEGER NOT NULL,
    connection_type TEXT NOT NULL,
    title TEXT NOT NULL,
    explanation TEXT NOT NULL
  );
`);

console.log('✅ Tabelas biblical_locations e cross_references criadas/verificadas com sucesso.');

// 3. Inserir semente de locais bíblicos essenciais
const locations = [
  {
    name: 'Ur dos Caldeus',
    ancient_name: 'Tell el-Muqayyar / אוּר כַּשְׂדִּים',
    latitude: 30.9625,
    longitude: 46.1042,
    era: 'Patriarcas',
    description: 'Cidade suméria sofisticada no sul da Mesopotâmia com o imponente Zigurates de Nana. Terra natal de Abrão (Abraão) de onde partiu por chamado de Deus.',
    key_verses: JSON.stringify(['Gn 11:31', 'Gn 15:7', 'Ne 9:7', 'At 7:2-4'])
  },
  {
    name: 'Harã',
    ancient_name: 'Harran / חָרָן',
    latitude: 36.8667,
    longitude: 39.0333,
    era: 'Patriarcas',
    description: 'Centro comercial e encruzilhada de caravanas na Alta Mesopotâmia (atual Turquia). Local onde Terá faleceu e de onde Abrão recebeu a ordem divina de ir para Canaã.',
    key_verses: JSON.stringify(['Gn 11:31-32', 'Gn 12:4-5', 'Gn 27:43', 'At 7:4'])
  },
  {
    name: 'Siquém',
    ancient_name: 'Shechem / Tell Balata / שְׁכֶם',
    latitude: 32.2133,
    longitude: 35.2819,
    era: 'Patriarcas',
    description: 'Vale fértil entre os montes Ebal e Gerizim. Primeiro local em Canaã onde Abrão construiu um altar ao Senhor e onde Jacó comprou um pedaço de terra e cavou um poço.',
    key_verses: JSON.stringify(['Gn 12:6-7', 'Gn 33:18-20', 'Js 24:32', 'Jo 4:5-6'])
  },
  {
    name: 'Hebrom',
    ancient_name: 'Kiriat-Arba / Hebron / חֶבְרוֹן',
    latitude: 31.5283,
    longitude: 35.0933,
    era: 'Patriarcas',
    description: 'Situada nos altos das montanhas de Judá (Carvalhais de Manre). Abrão viveu ali e adquiriu a caverna de Macpela como sepultura familiar perpétua.',
    key_verses: JSON.stringify(['Gn 13:18', 'Gn 23:2-19', 'Gn 35:27', '2Sm 2:1-4'])
  },
  {
    name: 'Monte Sinai',
    ancient_name: 'Jabal Musa / Horebe / הַר סִינַי',
    latitude: 28.5392,
    longitude: 33.9750,
    era: 'Êxodo',
    description: 'Montanha sagrada na Península do Sinai onde o Senhor desceu em fogo e fumaça, estabeleceu a Aliança com Israel e entregou a Torá e os Dez Mandamentos a Moisés.',
    key_verses: JSON.stringify(['Ex 19:1-25', 'Ex 20:1-21', 'Ex 24:12-18', 'Gl 4:24-25'])
  }
];

const checkLocation = db.prepare('SELECT id FROM biblical_locations WHERE name = ?');
const insertLocation = db.prepare(`
  INSERT INTO biblical_locations (name, ancient_name, latitude, longitude, era, description, key_verses)
  VALUES (@name, @ancient_name, @latitude, @longitude, @era, @description, @key_verses)
`);

const insertLocationsTx = db.transaction(() => {
  for (const loc of locations) {
    const existing = checkLocation.get(loc.name);
    if (!existing) {
      insertLocation.run(loc);
    }
  }
});
insertLocationsTx();

// 4. Inserir referências cruzadas de Gênesis
const crossReferences = [
  {
    source_book: 'Gênesis',
    source_chapter: 1,
    source_verse: 1,
    target_book: 'João',
    target_chapter: 1,
    target_verse: 1,
    connection_type: 'eco_teologico',
    title: 'O Logos na Criação',
    explanation: 'Assim como Gênesis 1:1 abre a narrativa com a criação do universo pela Palavra divina, João 1:1-3 ecoa explicitamente este início revelando que o Logos eterno (Cristo) já existia no princípio e todas as coisas foram feitas por intermédio d’Ele.'
  },
  {
    source_book: 'Gênesis',
    source_chapter: 3,
    source_verse: 15,
    target_book: 'Gálatas',
    target_chapter: 4,
    target_verse: 4,
    connection_type: 'cumprimento_profetico',
    title: 'A Semente da Mulher (Protoevangelho)',
    explanation: 'A primeira profecia messiânica das Escrituras (Gn 3:15) proclama a vitória do descendente da mulher sobre o poder da serpente. Paulo identifica a concretização em Gl 4:4, quando Deus enviou Seu Filho, nascido de mulher.'
  },
  {
    source_book: 'Gênesis',
    source_chapter: 3,
    source_verse: 15,
    target_book: 'Romanos',
    target_chapter: 16,
    target_verse: 20,
    connection_type: 'cumprimento_profetico',
    title: 'O Esmagamento de Satanás sob os pés',
    explanation: 'Ecoando a promessa de que a semente pisaria a cabeça da serpente, Paulo assegura à igreja em Rm 16:20 que em breve o Deus da paz esmagará Satanás debaixo dos vossos pés.'
  },
  {
    source_book: 'Gênesis',
    source_chapter: 22,
    source_verse: 2,
    target_book: 'João',
    target_chapter: 3,
    target_verse: 16,
    connection_type: 'tipo_sombra',
    title: 'O Sacrifício do Filho Único e Amado',
    explanation: 'A ordem a Abraão ("Toma teu filho, teu único filho Isaque, a quem amas... e oferece-o em holocausto") no Monte Moriá prefigura tipologicamente a entrega soberana do Pai ao enviar o Seu Filho Unigênito pela redenção do mundo.'
  },
  {
    source_book: 'Gênesis',
    source_chapter: 22,
    source_verse: 2,
    target_book: 'Hebreus',
    target_chapter: 11,
    target_verse: 17,
    connection_type: 'tipo_sombra',
    title: 'A Fé na Ressurreição no Moriá',
    explanation: 'Hebreus 11:17-19 interpreta a prova do Moriá revelando que Abraão creu que Deus era poderoso para ressuscitar Isaque dentre os mortos, de onde figuradamente também o recobrou, antecipando o mistério da Ressurreição.'
  }
];

const checkCrossReference = db.prepare(`
  SELECT id FROM cross_references 
  WHERE source_book = ? AND source_chapter = ? AND source_verse = ? 
    AND target_book = ? AND target_chapter = ? AND target_verse = ?
`);

const insertCrossReference = db.prepare(`
  INSERT INTO cross_references (
    source_book, source_chapter, source_verse,
    target_book, target_chapter, target_verse,
    connection_type, title, explanation
  ) VALUES (
    @source_book, @source_chapter, @source_verse,
    @target_book, @target_chapter, @target_verse,
    @connection_type, @title, @explanation
  )
`);

const insertCrossReferencesTx = db.transaction(() => {
  for (const ref of crossReferences) {
    const existing = checkCrossReference.get(
      ref.source_book,
      ref.source_chapter,
      ref.source_verse,
      ref.target_book,
      ref.target_chapter,
      ref.target_verse
    );
    if (!existing) {
      insertCrossReference.run(ref);
    }
  }
});
insertCrossReferencesTx();

// 5. Exibir contagem e registros finais
const countLocations = db.prepare('SELECT COUNT(*) as count FROM biblical_locations').get() as { count: number };
const countCrossRefs = db.prepare('SELECT COUNT(*) as count FROM cross_references').get() as { count: number };

console.log('\n--- RELATÓRIO DE POVOAMENTO DO BANCO DE DADOS ---');
console.log(`📍 Total de Locais Bíblicos (biblical_locations): ${countLocations.count}`);
console.log(`🔗 Total de Conexões Cruzadas (cross_references): ${countCrossRefs.count}`);

const sampleLocations = db.prepare('SELECT id, name, latitude, longitude, era FROM biblical_locations').all();
console.log('\nLocais cadastrados:');
console.table(sampleLocations);

const sampleRefs = db.prepare("SELECT id, source_book || ' ' || source_chapter || ':' || source_verse as origem, target_book || ' ' || target_chapter || ':' || target_verse as destino, connection_type, title FROM cross_references").all();
console.log('\nConexões cruzadas cadastradas:');
console.table(sampleRefs);

db.close();
console.log('\n🎉 Migração e seed concluídos com sucesso!');
