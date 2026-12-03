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

// 1. Criar tabelas biblical_locations e biblical_routes se não existirem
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

  CREATE TABLE IF NOT EXISTS biblical_routes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    biblical_character TEXT NOT NULL,
    description TEXT NOT NULL,
    era TEXT NOT NULL,
    color TEXT DEFAULT '#eab308',
    coordinates TEXT NOT NULL,
    stops TEXT
  );
`);

console.log('✅ Tabelas biblical_locations e biblical_routes verificadas/criadas com sucesso.');

// 2. Inserir novos locais em biblical_locations
interface NewLocation {
  name: string;
  ancient_name: string;
  latitude: number;
  longitude: number;
  era: string;
  description: string;
  key_verses: string[];
}

const newLocations: NewLocation[] = [
  {
    name: 'Jerusalém',
    ancient_name: 'Hierosolyma / יְרוּשָׁלַיִם',
    latitude: 31.7683,
    longitude: 35.2137,
    era: 'Ministério de Jesus',
    description: 'A Cidade Santa e coração espiritual de Israel. Palco do ministério final de Jesus Cristo, da Última Ceia, crucificação no Gólgota, ressurreição triunfal e do derramamento do Espírito Santo no Pentecostes.',
    key_verses: ['Mt 21:1-11', 'Lc 24:44-53', 'At 1:8', 'At 2:1-4']
  },
  {
    name: 'Belém',
    ancient_name: 'Bethlehem Ephrathah / בֵּית לֶחֶם',
    latitude: 31.7054,
    longitude: 35.2024,
    era: 'Ministério de Jesus',
    description: 'A "Casa do Pão", cidade natal do rei Davi e berço do nascimento do Messias, cumprindo fielmente a profecia milenar de Miqueias 5:2.',
    key_verses: ['Mq 5:2', 'Mt 2:1-6', 'Lc 2:1-20']
  },
  {
    name: 'Nazaré',
    ancient_name: 'Nazareth / נָצְרַת',
    latitude: 32.7019,
    longitude: 35.2979,
    era: 'Ministério de Jesus',
    description: 'Cidadezinha na Baixa Galileia onde Jesus cresceu em sabedoria, estatura e graça diante de Deus e dos homens, e onde iniciou publicamente Seu ministério na sinagoga.',
    key_verses: ['Mt 2:23', 'Lc 2:39-52', 'Lc 4:16-30']
  },
  {
    name: 'Cafarnaum',
    ancient_name: 'Kfar Nahum / כְּפַר נַחוּם',
    latitude: 32.8803,
    longitude: 35.5750,
    era: 'Ministério de Jesus',
    description: 'Vila de pescadores às margens do Mar da Galileia, conhecida como a "Sua cidade" durante o ministério galileu de Jesus. Cenário de inúmeros milagres, curas e dos ensinos sobre o Pão da Vida.',
    key_verses: ['Mt 4:13', 'Mt 8:5-17', 'Mc 2:1-12', 'Jo 6:24-59']
  },
  {
    name: 'Jericó',
    ancient_name: 'Tell es-Sultan / יְרִיחוֹ',
    latitude: 31.8667,
    longitude: 35.4500,
    era: 'Patriarcas',
    description: 'Uma das cidades mais antigas do mundo, oásis no vale do Jordão. Ponto crucial na conquista de Canaã sob Josué e local de encontros restauradores de Jesus com Zaqueu e o cego Bartimeu.',
    key_verses: ['Js 6:1-27', 'Mc 10:46-52', 'Lc 19:1-10']
  },
  {
    name: 'Éfeso',
    ancient_name: 'Ephesus / Ἔφεσος',
    latitude: 37.9489,
    longitude: 27.3639,
    era: 'Igreja Primitiva',
    description: 'Metrópole estratégica da Ásia Menor com o famoso Templo de Ártemis. Centro vibrante das missões paulinas por mais de dois anos e destinatária da célebre Carta aos Efésios e mensagem no Apocalipse.',
    key_verses: ['At 19:1-41', 'Ef 1:1-14', 'Ap 2:1-7']
  },
  {
    name: 'Filipos',
    ancient_name: 'Philippi / Φίλιπποι',
    latitude: 41.0133,
    longitude: 24.2861,
    era: 'Igreja Primitiva',
    description: 'Colônia romana na Macedônia e porta de entrada do Evangelho na Europa. Local da conversão de Lídia, da libertação na prisão com cânticos à meia-noite e da fundação da amada igreja dos filipenses.',
    key_verses: ['At 16:11-40', 'Fp 1:3-11', 'Fp 4:4-13']
  },
  {
    name: 'Roma',
    ancient_name: 'Roma / Ῥώμη',
    latitude: 41.9028,
    longitude: 12.4964,
    era: 'Igreja Primitiva',
    description: 'Capital do grandioso Império Romano. Ponto culminante das viagens e do testemunho de Paulo relatados no livro de Atos, onde pregou ousadamente o Reino de Deus sob custódia antes de seu martírio.',
    key_verses: ['At 28:14-31', 'Rm 1:7-17', '2Tm 4:6-8']
  }
];

const checkLocation = db.prepare('SELECT id FROM biblical_locations WHERE name = ?');
const insertLocation = db.prepare(`
  INSERT INTO biblical_locations (name, ancient_name, latitude, longitude, era, description, key_verses)
  VALUES (@name, @ancient_name, @latitude, @longitude, @era, @description, @key_verses)
`);
const updateLocation = db.prepare(`
  UPDATE biblical_locations
  SET ancient_name = @ancient_name, latitude = @latitude, longitude = @longitude,
      era = @era, description = @description, key_verses = @key_verses
  WHERE id = @id
`);

const insertOrUpdateLocationsTx = db.transaction(() => {
  for (const loc of newLocations) {
    const existing = checkLocation.get(loc.name) as { id: number } | undefined;
    const payload = {
      ...loc,
      key_verses: JSON.stringify(loc.key_verses)
    };

    if (existing) {
      updateLocation.run({ ...payload, id: existing.id });
      console.log(`🔄 Local atualizado: ${loc.name}`);
    } else {
      insertLocation.run(payload);
      console.log(`✨ Novo local inserido: ${loc.name}`);
    }
  }
});

insertOrUpdateLocationsTx();

// 3. Inserir rotas em biblical_routes
interface NewRoute {
  title: string;
  biblical_character: string;
  description: string;
  era: string;
  color: string;
  coordinates: number[][];
  stops?: Array<{ name: string; lat: number; lng: number; order: number }>;
}

const routesToSeed: NewRoute[] = [
  {
    title: 'A Rota do Êxodo e Peregrinação',
    biblical_character: 'Moisés',
    description: 'A histórica travessia do Mar Vermelho, a marcha através das águas amargas de Mara, o acampamento sagrado no sopé do Monte Sinai (Horebe) para a entrega da Lei, e a peregrinação pelo deserto de Parã até as fronteiras de Canaã.',
    era: 'Êxodo',
    color: '#f59e0b',
    coordinates: [
      [30.5852, 32.2654], // Ramessés / Sucote (Delta do Nilo / Fronteira)
      [29.9668, 32.5599], // Travessia do Mar Vermelho
      [28.5392, 33.9750], // Monte Sinai / Horebe
      [29.5577, 34.9519], // Cades-Barneia / Deserto de Parã
      [30.3285, 35.4444], // Petra / Edom / Deserto de Zim
      [31.7683, 35.7000]  // Monte Nebo / Planícies de Moabe em direção à Terra Prometida
    ],
    stops: [
      { name: 'Sucote / Fronteira do Egito', lat: 30.5852, lng: 32.2654, order: 1 },
      { name: 'Travessia do Mar Vermelho', lat: 29.9668, lng: 32.5599, order: 2 },
      { name: 'Monte Sinai (Horebe)', lat: 28.5392, lng: 33.9750, order: 3 },
      { name: 'Cades-Barneia', lat: 29.5577, lng: 34.9519, order: 4 },
      { name: 'Contorno de Edom', lat: 30.3285, lng: 35.4444, order: 5 },
      { name: 'Monte Nebo (Visão de Canaã)', lat: 31.7683, lng: 35.7000, order: 6 }
    ]
  },
  {
    title: '1ª Viagem Missionária de Paulo',
    biblical_character: 'Paulo',
    description: 'A pioneira jornada evangelística do apóstolo Paulo com Barnabé e João Marcos. Partindo de Antioquia da Síria, passando pela ilha de Chipre (Salamina e Pafos), avançando pela Panfília e Galácia do Sul (Antioquia da Pisídia, Icônio, Listra e Derbe) e retornando fortalecendo os novos discípulos.',
    era: 'Igreja Primitiva',
    color: '#3b82f6',
    coordinates: [
      [36.2021, 36.1606], // Antioquia da Síria
      [35.9186, 35.9328], // Selêucia (porto)
      [35.1667, 33.3667], // Salamina (Chipre)
      [34.7754, 32.4245], // Pafos (Chipre)
      [36.9081, 30.7056], // Perge (Panfília)
      [37.8746, 32.4932], // Icônio
      [37.3875, 32.8089], // Listra / Derbe
      [36.2021, 36.1606]  // Retorno a Antioquia da Síria
    ],
    stops: [
      { name: 'Antioquia da Síria', lat: 36.2021, lng: 36.1606, order: 1 },
      { name: 'Selêucia', lat: 35.9186, lng: 35.9328, order: 2 },
      { name: 'Salamina', lat: 35.1667, lng: 33.3667, order: 3 },
      { name: 'Pafos', lat: 34.7754, lng: 32.4245, order: 4 },
      { name: 'Perge', lat: 36.9081, lng: 30.7056, order: 5 },
      { name: 'Icônio', lat: 37.8746, lng: 32.4932, order: 6 },
      { name: 'Listra & Derbe', lat: 37.3875, lng: 32.8089, order: 7 },
      { name: 'Regresso a Antioquia', lat: 36.2021, lng: 36.1606, order: 8 }
    ]
  }
];

const checkRoute = db.prepare('SELECT id FROM biblical_routes WHERE title = ?');
const insertRoute = db.prepare(`
  INSERT INTO biblical_routes (title, biblical_character, description, era, color, coordinates, stops)
  VALUES (@title, @biblical_character, @description, @era, @color, @coordinates, @stops)
`);
const updateRoute = db.prepare(`
  UPDATE biblical_routes
  SET biblical_character = @biblical_character, description = @description,
      era = @era, color = @color, coordinates = @coordinates, stops = @stops
  WHERE id = @id
`);

const insertOrUpdateRoutesTx = db.transaction(() => {
  for (const r of routesToSeed) {
    const existing = checkRoute.get(r.title) as { id: number } | undefined;
    const payload = {
      title: r.title,
      biblical_character: r.biblical_character,
      description: r.description,
      era: r.era,
      color: r.color,
      coordinates: JSON.stringify(r.coordinates),
      stops: r.stops ? JSON.stringify(r.stops) : null
    };

    if (existing) {
      updateRoute.run({ ...payload, id: existing.id });
      console.log(`🔄 Rota bíblica atualizada: ${r.title}`);
    } else {
      insertRoute.run(payload);
      console.log(`✨ Nova rota bíblica inserida: ${r.title}`);
    }
  }
});

insertOrUpdateRoutesTx();

const totalLocations = db.prepare('SELECT COUNT(*) as count FROM biblical_locations').get() as { count: number };
const totalRoutes = db.prepare('SELECT COUNT(*) as count FROM biblical_routes').get() as { count: number };

console.log(`\n🎉 Migração e expansão concluídas com sucesso!`);
console.log(`📍 Total de Locais Bíblicos: ${totalLocations.count}`);
console.log(`🛤️ Total de Rotas Bíblicas: ${totalRoutes.count}`);
