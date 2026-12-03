import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import path from 'node:path';
import fs from 'node:fs';
import bcrypt from 'bcryptjs';
import db from './db/index.js';
import { BIBLE_BOOKS } from './booksData.js';
import { generateCommentaryForVerse } from './geminiService.js';
import { defaultAudioProvider } from './services/audioProvider.js';
import { defaultBibleProvider, SUPPORTED_VERSIONS } from './services/bibleProvider.js';
import { generateToken, verifyToken, getActiveUserIdentifier } from './services/authService.js';
import { initAndSeedThematicStudies } from './thematicStudiesData.js';
import { initAndSeedLexicon, getLexiconForVerse } from './lexiconService.js';

// Garantir criação das tabelas e seed inaugural de Estudos Bíblicos Temáticos e Léxico Bíblico
try {
  initAndSeedThematicStudies();
  initAndSeedLexicon();
} catch (err) {
  console.error('[Init] Erro ao inicializar tabelas/seed:', err);
}

const app = express();
const PORT = process.env.PORT || 3001;
const IS_PROD = process.env.NODE_ENV === 'production';

// Middlewares de Segurança e Otimização
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://unpkg.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:', 'blob:'],
        mediaSrc: ["'self'", 'https://archive.org', 'https://*.archive.org'],
        connectSrc: ["'self'", 'https:'],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

app.use(compression());
app.use(
  cors({
    origin: IS_PROD ? false : true,
    credentials: true,
  })
);
app.use(express.json());

// Status da API
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Hagah' });
});

// ==========================================
// ROTAS DE AUTENTICAÇÃO E PERFIL DO USUÁRIO
// ==========================================

// POST /api/auth/register: Criar conta de usuário
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password || password.length < 6) {
    return res.status(400).json({ error: 'Nome, e-mail válido e senha de no mínimo 6 caracteres são obrigatórios.' });
  }

  const cleanEmail = email.trim().toLowerCase();

  try {
    const existing = db.prepare('SELECT id FROM users WHERE LOWER(email) = ?').get(cleanEmail);
    if (existing) {
      return res.status(409).json({ error: 'Este e-mail já está em uso.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const result = db.prepare(`
      INSERT INTO users (name, email, password_hash)
      VALUES (?, ?, ?)
    `).run(name.trim(), cleanEmail, passwordHash);

    const userId = Number(result.lastInsertRowid);
    const token = generateToken({ id: userId, email: cleanEmail, name: name.trim() });

    res.status(201).json({
      token,
      user: {
        id: userId,
        name: name.trim(),
        email: cleanEmail,
        profile_preferences: null,
      },
    });
  } catch (error) {
    console.error('[Auth Register] Erro:', error);
    res.status(500).json({ error: 'Erro ao cadastrar usuário.' });
  }
});

// POST /api/auth/login: Entrar com e-mail e senha
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
  }

  const cleanEmail = email.trim().toLowerCase();

  try {
    const user = db.prepare(`
      SELECT id, name, email, password_hash, profile_preferences
      FROM users
      WHERE LOWER(email) = ?
    `).get(cleanEmail) as { id: number; name: string; email: string; password_hash: string; profile_preferences: string | null } | undefined;

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const token = generateToken({ id: user.id, email: user.email, name: user.name });

    let parsedPreferences = null;
    if (user.profile_preferences) {
      try {
        parsedPreferences = JSON.parse(user.profile_preferences);
      } catch {}
    }

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile_preferences: parsedPreferences,
      },
    });
  } catch (error) {
    console.error('[Auth Login] Erro:', error);
    res.status(500).json({ error: 'Erro ao autenticar usuário.' });
  }
});

// GET /api/auth/me: Validação da sessão ativa
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Não autenticado.' });
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Sessão expirada ou inválida.' });
  }

  try {
    const user = db.prepare(`
      SELECT id, name, email, profile_preferences, created_at
      FROM users
      WHERE id = ?
    `).get(decoded.id) as { id: number; name: string; email: string; profile_preferences: string | null; created_at: string } | undefined;

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    let parsedPreferences = null;
    if (user.profile_preferences) {
      try {
        parsedPreferences = JSON.parse(user.profile_preferences);
      } catch {}
    }

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile_preferences: parsedPreferences,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter dados do usuário.' });
  }
});

// POST /api/user/profile-onboarding: Salvar respostas de perfil do usuário
app.post('/api/user/profile-onboarding', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  const { purpose, dailyTime, studyApproach, habitTime } = req.body;

  const preferences = {
    purpose: purpose || 'Paz contra ansiedade',
    dailyTime: dailyTime || '3 min Microdevocional',
    studyApproach: studyApproach || 'Aplicação pastoral prática',
    habitTime: habitTime || 'Manhã',
    completedAt: new Date().toISOString(),
  };

  try {
    if (userIdentifier !== 'guest') {
      const userId = Number(userIdentifier);
      if (!Number.isNaN(userId)) {
        db.prepare(`
          UPDATE users
          SET profile_preferences = ?
          WHERE id = ?
        `).run(JSON.stringify(preferences), userId);
      }
    }

    res.json({ success: true, preferences });
  } catch (error) {
    console.error('[Profile Onboarding] Erro:', error);
    res.status(500).json({ error: 'Erro ao salvar perfil.' });
  }
});

// POST /api/user/update-profile: Atualizar nome ou senha
app.post('/api/user/update-profile', async (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  if (userIdentifier === 'guest') {
    return res.status(400).json({ error: 'Crie uma conta para salvar alterações de perfil permanente.' });
  }

  const userId = Number(userIdentifier);
  const { name, newPassword } = req.body;

  try {
    if (name?.trim()) {
      db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name.trim(), userId);
    }

    if (newPassword && newPassword.length >= 6) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(newPassword, salt);
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, userId);
    }

    const updated = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(userId);
    res.json({ success: true, user: updated });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar perfil.' });
  }
});

// GET /api/versions: Retorna versões bíblicas disponíveis com indicação offline/online
app.get('/api/versions', (_req, res) => {
  try {
    res.json(SUPPORTED_VERSIONS);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar versões bíblicas.' });
  }
});

// GET /api/devotional/today (e alias /api/expositions/today): Devocional Diário determinístico por data (book_expositions)
const handleDevotionalToday = (_req: express.Request, res: express.Response) => {
  try {
    // 1. Obter a data atual no fuso de Brasília (America/Sao_Paulo) no formato YYYY-MM-DD
    const dateStr = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    // 2. Gerar inteiro determinístico a partir da string da data (soma ponderada / hash simples)
    let seed = 0;
    for (let i = 0; i < dateStr.length; i++) {
      seed = (seed * 31 + dateStr.charCodeAt(i) * (i + 1)) >>> 0;
    }

    // 3. Contar o total de registros em book_expositions
    const countRow = db.prepare('SELECT COUNT(*) as total FROM book_expositions').get() as { total: number } | undefined;
    const totalRecords = countRow?.total || 0;

    if (totalRecords === 0) {
      return res.status(404).json({ error: 'Nenhuma exposição encontrada no banco de dados.' });
    }

    // 4. Calcular o offset
    const offset = seed % totalRecords;

    // 5. Buscar a exposição correspondente
    const exposition = db.prepare(`
      SELECT id, book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
      FROM book_expositions
      ORDER BY id ASC
      LIMIT 1 OFFSET ?
    `).get(offset) as Record<string, any> | undefined;

    if (!exposition) {
      return res.status(404).json({ error: 'Exposição não encontrada para a data atual.' });
    }

    return res.json({
      ...exposition,
      date: dateStr,
    });
  } catch (error) {
    console.error('[Devotional Today] Erro:', error);
    return res.status(500).json({ error: 'Erro ao carregar o devocional diário.' });
  }
};

app.get('/api/devotional/today', handleDevotionalToday);
app.get('/api/expositions/today', handleDevotionalToday);

// GET /api/devotional/daily: Retorna microdevocional sequencial do dia
app.get('/api/devotional/daily', (_req, res) => {
  try {
    // Lista de passagens fundamentais para rotação diária diversificada
    const candidateTracks = [
      { book: 'Salmos', chapter: 23 },
      { book: 'Salmos', chapter: 1 },
      { book: 'Salmos', chapter: 91 },
      { book: 'Salmos', chapter: 121 },
      { book: 'Salmos', chapter: 139 },
      { book: 'Provérbios', chapter: 1 },
      { book: 'Provérbios', chapter: 2 },
      { book: 'Provérbios', chapter: 3 },
      { book: 'Mateus', chapter: 5 },
      { book: 'Mateus', chapter: 6 },
    ];

    // Seed determinístico diário baseado na data (YYYY-MM-DD)
    const todayStr = new Date().toISOString().split('T')[0];
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = (hash << 5) - hash + todayStr.charCodeAt(i);
      hash |= 0;
    }
    const daySeed = Math.abs(hash);

    // Busca todos os versículos que já possuem comentário dentro das trilhas selecionadas
    const trackPlaceholders = candidateTracks.map(() => '(LOWER(c.book) = LOWER(?) AND c.chapter = ?)').join(' OR ');
    const queryParams: (string | number)[] = [];
    candidateTracks.forEach((t) => {
      queryParams.push(t.book, t.chapter);
    });

    const availableCommentaries = db.prepare(`
      SELECT c.*, v.text as verse_text
      FROM verse_commentaries c
      JOIN bible_verses v ON LOWER(c.book) = LOWER(v.book) AND c.chapter = v.chapter AND c.verse = v.verse
      WHERE v.version_id = 'acf' AND (${trackPlaceholders})
      ORDER BY c.book ASC, c.chapter ASC, c.verse ASC
    `).all(...queryParams) as {
      id: number;
      book: string;
      chapter: number;
      verse: number;
      historical_context: string;
      exegetical_meaning: string;
      practical_application: string;
      verse_text: string;
    }[];

    let commentary: typeof availableCommentaries[0] | undefined;

    if (availableCommentaries.length > 0) {
      // Rotação determinística e uniforme sobre todos os versículos comentados das trilhas
      commentary = availableCommentaries[daySeed % availableCommentaries.length];
    } else {
      // Fallback para qualquer comentário gravado no banco
      commentary = db.prepare(`
        SELECT c.*, v.text as verse_text
        FROM verse_commentaries c
        JOIN bible_verses v ON LOWER(c.book) = LOWER(v.book) AND c.chapter = v.chapter AND c.verse = v.verse
        WHERE v.version_id = 'acf'
        ORDER BY c.id ASC
        LIMIT 1
      `).get() as typeof commentary;
    }

    // Fallback caso não haja registros em verse_commentaries
    const book = commentary?.book || 'Salmos';
    const chapter = commentary?.chapter || 23;
    const verse = commentary?.verse || 1;
    const verseText = commentary?.verse_text || 'O Senhor é o meu pastor, nada me faltará.';
    const histContext = commentary?.historical_context || 'Salmo atribuído a Davi, refletindo a experiência pastoral de Israel sob a providência contínua de Yahweh.';
    const exegMeaning = commentary?.exegetical_meaning || 'No hebraico, "Yahweh Roi" expressa a tutela íntima de Deus que supre de forma suficiente todas as carências da alma.';
    const practApp = commentary?.practical_application || 'Confie que a providência divina basta para suas ansiedades e decisões nesta jornada diária.';

    const todayDate = new Date().toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    const devotional = {
      title: `Descanso no Bom Pastor`,
      date: todayDate,
      book,
      chapter,
      verse,
      steps: [
        {
          id: 'scripture',
          type: 'verse',
          badge: 'Palavra Viva',
          reference: `${book} ${chapter}:${verse}`,
          content: verseText,
          prompt: 'Respire fundo e leia em voz alta meditando em cada termo.',
        },
        {
          id: 'context',
          type: 'historical',
          badge: 'Origem & Contexto',
          reference: 'O Cenário Bíblico',
          content: histContext,
          prompt: 'Entender a história ilumina a intenção original do autor inspirado.',
        },
        {
          id: 'exegesis',
          type: 'meaning',
          badge: 'Significado Profundo',
          reference: 'Exegese do Texto',
          content: exegMeaning,
          prompt: 'A riqueza das palavras originais revela o cuidado presente de Deus.',
        },
        {
          id: 'reflection',
          type: 'application',
          badge: 'Reflexão & Diário',
          reference: 'Aplicação Pessoal',
          content: practApp,
          question: 'Em qual área da sua vida hoje você mais precisa descansar na suficiência de Deus?',
        },
        {
          id: 'prayer',
          type: 'prayer',
          badge: 'Oração de Entrega',
          reference: 'Momento com Deus',
          content: 'Senhor, Tu és meu Pastor. Renuncio à ansiedade e recebo Tua direção serena para o meu dia. Amém.',
          prompt: 'Faça desta oração o compromisso do seu coração para hoje.',
        },
      ],
    };

    res.json(devotional);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao carregar o microdevocional do dia.' });
  }
});

// GET /api/bible/books: Retorna os 66 livros bíblicos divididos por testamento
app.get('/api/bible/books', (_req, res) => {
  try {
    const oldTestament = BIBLE_BOOKS.filter((b) => b.testament === 'Antigo Testamento');
    const newTestament = BIBLE_BOOKS.filter((b) => b.testament === 'Novo Testamento');

    res.json({
      total: BIBLE_BOOKS.length,
      oldTestament,
      newTestament,
      all: BIBLE_BOOKS,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao carregar livros bíblicos.' });
  }
});

// GET /api/audio/:version/:book/:chapter: Retorna streaming de áudio MP3 do capítulo via AudioProvider desacoplado
app.get('/api/audio/:version/:book/:chapter', async (req, res) => {
  const { version, book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const audioResult = await defaultAudioProvider.getChapterAudio(book, chapterNum, version);

    if (!audioResult) {
      return res.status(404).json({
        available: false,
        error: 'Áudio não disponível para esta passagem.',
      });
    }

    res.json({
      available: true,
      audio_url: audioResult.audio_url,
      duration_seconds: audioResult.duration_seconds || 180,
      narrator: audioResult.narrator || 'Áudio Bíblia',
    });
  } catch (error) {
    console.error('[API Audio] Erro ao obter áudio:', error);
    res.status(500).json({ error: 'Erro ao processar áudio do capítulo.' });
  }
});

// GET /api/verses/:version/:book/:chapter: Retorna versículos via BibleProvider (SQLite local ou cache de API externa)
app.get('/api/verses/:version/:book/:chapter', async (req, res) => {
  const { version, book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const verses = await defaultBibleProvider.getVerses(version, book, chapterNum);
    res.json(verses);
  } catch (error) {
    console.error('[API Verses] Erro ao obter versículos:', error);
    res.status(500).json({ error: 'Erro ao buscar versículos.' });
  }
});

// GET /api/bible/compare: Comparação paralela de um versículo em todas as versões bíblicas disponíveis
const handleBibleCompare = async (req: express.Request, res: express.Response) => {
  const bookParam = String(req.query.book || req.params.book || '').trim();
  const chapterParam = String(req.query.chapter || req.params.chapter || '').trim();
  const verseParam = String(req.query.verse || req.params.verse || '').trim();

  const chapterNum = parseInt(chapterParam, 10);
  const verseNum = parseInt(verseParam, 10);

  if (!bookParam || Number.isNaN(chapterNum) || Number.isNaN(verseNum) || chapterNum < 1 || verseNum < 1) {
    return res.status(400).json({ error: 'Parâmetros book, chapter e verse válidos são obrigatórios.' });
  }

  try {
    // 1. Coletar catálogo de versões disponíveis (SUPPORTED_VERSIONS + quaisquer versões extras em bible_versions)
    const dbVersions = db
      .prepare('SELECT id, name, abbreviation FROM bible_versions ORDER BY id ASC')
      .all() as { id: string; name: string; abbreviation: string }[];

    const versionCatalogMap = new Map<string, { id: string; code: string; name: string }>();

    for (const v of SUPPORTED_VERSIONS) {
      versionCatalogMap.set(v.id.toLowerCase(), {
        id: v.id.toLowerCase(),
        code: (v.abbreviation || v.id).toUpperCase(),
        name: v.name,
      });
    }

    for (const row of dbVersions) {
      const key = row.id.toLowerCase();
      if (!versionCatalogMap.has(key)) {
        versionCatalogMap.set(key, {
          id: key,
          code: (row.abbreviation || row.id).toUpperCase(),
          name: row.name,
        });
      }
    }

    const selectSingleVerseStmt = db.prepare(`
      SELECT text
      FROM bible_verses
      WHERE LOWER(version_id) = LOWER(?) AND LOWER(book) = LOWER(?) AND chapter = ? AND verse = ?
      LIMIT 1
    `);

    const versionsResult: { code: string; name: string; text: string }[] = [];

    // 2. Buscar o versículo em cada versão disponível (hidratando via BibleProvider se necessário)
    for (const ver of versionCatalogMap.values()) {
      let row = selectSingleVerseStmt.get(ver.id, bookParam, chapterNum, verseNum) as { text: string } | undefined;

      if (!row) {
        // Hidrata o capítulo no cache SQLite caso seja versão suportada (NVI, ARA, etc.)
        const chapterVerses = await defaultBibleProvider.getVerses(ver.id, bookParam, chapterNum);
        const matched = chapterVerses.find((cv) => cv.verse === verseNum);
        if (matched?.text) {
          row = { text: matched.text };
        }
      }

      if (row?.text) {
        versionsResult.push({
          code: ver.code,
          name: ver.name,
          text: row.text,
        });
      }
    }

    return res.json({
      reference: `${bookParam} ${chapterNum}:${verseNum}`,
      versions: versionsResult,
    });
  } catch (error) {
    console.error('[API Bible Compare] Erro ao comparar versões:', error);
    return res.status(500).json({ error: 'Erro ao buscar comparação de versões bíblicas.' });
  }
};

app.get('/api/bible/compare', handleBibleCompare);
app.get('/api/bible/compare/:book/:chapter/:verse', handleBibleCompare);

// GET /api/bible/lexicon: Termos Originais (Hebraico/Grego) e Códigos Strong do versículo
const handleBibleLexicon = (req: express.Request, res: express.Response) => {
  const bookParam = String(req.query.book || req.params.book || '').trim();
  const chapterParam = String(req.query.chapter || req.params.chapter || '').trim();
  const verseParam = String(req.query.verse || req.params.verse || '').trim();

  const chapterNum = parseInt(chapterParam, 10);
  const verseNum = parseInt(verseParam, 10);

  if (!bookParam || Number.isNaN(chapterNum) || Number.isNaN(verseNum) || chapterNum < 1 || verseNum < 1) {
    return res.status(400).json({ error: 'Parâmetros book, chapter e verse válidos são obrigatórios.' });
  }

  try {
    const entries = getLexiconForVerse(bookParam, chapterNum, verseNum);
    return res.json(entries);
  } catch (error) {
    console.error('[API Bible Lexicon] Erro ao consultar léxico:', error);
    return res.status(500).json({ error: 'Erro ao consultar léxico bíblico.' });
  }
};

app.get('/api/bible/lexicon', handleBibleLexicon);
app.get('/api/bible/lexicon/:book/:chapter/:verse', handleBibleLexicon);

// GET /api/bible/search: Busca textual de termos e palavras-chave na tradução bíblica ativa
app.get('/api/bible/search', (req, res) => {
  const q = String(req.query.q || '').trim();
  const versionParam = String(req.query.version || 'acf').trim().toLowerCase();
  const rawLimit = parseInt(String(req.query.limit || '10'), 10);
  const limit = !Number.isNaN(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : 10;

  if (!q || q.length < 2) {
    return res.json([]);
  }

  try {
    const likePattern = `%${q}%`;

    // 1. Tenta buscar na versão solicitada
    let rows = db
      .prepare(
        `
        SELECT id, version_id, book, chapter, verse, text
        FROM bible_verses
        WHERE LOWER(version_id) = LOWER(?) AND text LIKE ?
        ORDER BY id ASC
        LIMIT ?
      `
      )
      .all(versionParam, likePattern, limit) as {
      id: number;
      version_id: string;
      book: string;
      chapter: number;
      verse: number;
      text: string;
    }[];

    // 2. Fallback para 'acf' caso a versão online ainda não esteja toda cacheada localmente
    if (rows.length === 0 && versionParam !== 'acf') {
      rows = db
        .prepare(
          `
          SELECT id, version_id, book, chapter, verse, text
          FROM bible_verses
          WHERE LOWER(version_id) = 'acf' AND text LIKE ?
          ORDER BY id ASC
          LIMIT ?
        `
        )
        .all(likePattern, limit) as typeof rows;
    }

    const formatted = rows.map((r) => ({
      ...r,
      reference: `${r.book} ${r.chapter}:${r.verse}`,
    }));

    return res.json(formatted);
  } catch (error) {
    console.error('[API Bible Search] Erro na busca textual:', error);
    return res.status(500).json({ error: 'Erro ao pesquisar texto bíblico.' });
  }
});

// GET /api/search/catalog: Catálogo leve de localidades do Atlas e Estudos/Módulos Temáticos para Busca Global (Cmd+K)
app.get('/api/search/catalog', (_req, res) => {
  try {
    const rawLocations = db
      .prepare(
        'SELECT id, name, ancient_name, latitude, longitude, era, description, key_verses FROM biblical_locations ORDER BY name ASC'
      )
      .all() as any[];

    const locationsMap = new Map<string, any>();
    for (const loc of rawLocations) {
      let parsedVerses: string[] = [];
      if (loc.key_verses) {
        try {
          parsedVerses = JSON.parse(loc.key_verses);
        } catch {}
      }
      locationsMap.set(loc.name.toLowerCase(), {
        name: loc.name,
        ancient_name: loc.ancient_name || undefined,
        lat: loc.latitude,
        lng: loc.longitude,
        era: loc.era,
        description: loc.description,
        key_verses: parsedVerses,
      });
    }

    const studies = db
      .prepare('SELECT id, slug, title, subtitle, category, era, description FROM thematic_studies ORDER BY is_featured DESC, id ASC')
      .all() as any[];

    const modules = db
      .prepare('SELECT id, study_id, module_order, title, subtitle, biblical_references, atlas_points FROM thematic_modules ORDER BY study_id ASC, module_order ASC')
      .all() as any[];

    const studyById = new Map<number, any>();
    for (const s of studies) {
      studyById.set(s.id, s);
    }

    const thematicItems: any[] = [];
    for (const s of studies) {
      thematicItems.push({
        type: 'study',
        studyId: s.id,
        slug: s.slug,
        title: s.title,
        subtitle: s.subtitle,
        category: s.category,
        moduleOrder: 1,
      });
    }

    for (const m of modules) {
      const parentStudy = studyById.get(m.study_id);
      if (parentStudy) {
        thematicItems.push({
          type: 'module',
          studyId: parentStudy.id,
          slug: parentStudy.slug,
          studyTitle: parentStudy.title,
          title: m.title,
          subtitle: m.subtitle || parentStudy.title,
          category: parentStudy.category,
          moduleOrder: m.module_order,
        });
      }

      if (m.atlas_points) {
        try {
          const pts = JSON.parse(m.atlas_points) as any[];
          for (const pt of pts) {
            if (pt?.name && !locationsMap.has(pt.name.toLowerCase())) {
              locationsMap.set(pt.name.toLowerCase(), {
                name: pt.name,
                ancient_name: pt.ancient_name,
                lat: pt.lat,
                lng: pt.lng,
                era: pt.era || parentStudy?.era || 'Bíblico',
                description: pt.description || '',
                key_verses: pt.key_verses || [],
              });
            }
          }
        } catch {}
      }
    }

    return res.json({
      locations: Array.from(locationsMap.values()),
      thematicItems,
    });
  } catch (error) {
    console.error('[API Search Catalog] Erro:', error);
    return res.status(500).json({ error: 'Erro ao carregar catálogo de busca.' });
  }
});

// GET /api/commentary/:book/:chapter/:verse: Retorna comentário salvo
app.get('/api/commentary/:book/:chapter/:verse', (req, res) => {
  const { book, chapter, verse } = req.params;
  const chapterNum = parseInt(chapter, 10);
  const verseNum = parseInt(verse, 10);

  if (Number.isNaN(chapterNum) || Number.isNaN(verseNum)) {
    return res.status(400).json({ error: 'Capítulo ou versículo inválido.' });
  }

  try {
    const commentary = db.prepare(`
      SELECT id, book, chapter, verse, historical_context, exegetical_meaning, practical_application, created_at
      FROM verse_commentaries
      WHERE LOWER(book) = LOWER(?) AND chapter = ? AND verse = ?
    `).get(book, chapterNum, verseNum);

    if (!commentary) {
      return res.status(404).json({ error: 'Comentário não encontrado para o versículo selecionado.' });
    }

    res.json(commentary);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar comentário.' });
  }
});

// PUT /api/commentary/:id: Permite atualizar textos de um comentário existente
app.put('/api/commentary/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { historical_context, exegetical_meaning, practical_application } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID de comentário inválido.' });
  }

  try {
    const result = db.prepare(`
      UPDATE verse_commentaries
      SET 
        historical_context = COALESCE(?, historical_context),
        exegetical_meaning = COALESCE(?, exegetical_meaning),
        practical_application = COALESCE(?, practical_application)
      WHERE id = ?
    `).run(historical_context, exegetical_meaning, practical_application, id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Comentário não encontrado.' });
    }

    const updated = db.prepare('SELECT * FROM verse_commentaries WHERE id = ?').get(id);
    res.json({ success: true, commentary: updated });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar comentário.' });
  }
});

// POST /api/commentary/generate-single: Gera comentário sob demanda via Gemini
app.post('/api/commentary/generate-single', async (req, res) => {
  const { book, chapter, verse } = req.body;
  const chapterNum = parseInt(chapter, 10);
  const verseNum = parseInt(verse, 10);

  if (!book || Number.isNaN(chapterNum) || Number.isNaN(verseNum)) {
    return res.status(400).json({ error: 'Livro, capítulo ou versículo inválido.' });
  }

  try {
    // Buscar texto do versículo
    const verseRecord = db.prepare(`
      SELECT text FROM bible_verses
      WHERE LOWER(book) = LOWER(?) AND chapter = ? AND verse = ?
      LIMIT 1
    `).get(book, chapterNum, verseNum) as { text: string } | undefined;

    if (!verseRecord) {
      return res.status(404).json({ error: 'Versículo bíblico não encontrado no banco.' });
    }

    const commentary = await generateCommentaryForVerse(book, chapterNum, verseNum, verseRecord.text);
    const saved = db.prepare(`
      SELECT * FROM verse_commentaries
      WHERE LOWER(book) = LOWER(?) AND chapter = ? AND verse = ?
    `).get(book, chapterNum, verseNum);

    res.json({ success: true, commentary: saved });
  } catch (error) {
    console.error('Erro ao gerar comentário individual:', error);
    res.status(500).json({ error: error instanceof Error ? error.message : 'Erro ao gerar comentário com IA.' });
  }
});

// GET /api/admin/coverage: Estatísticas de cobertura bíblica vs. comentários
app.get('/api/admin/coverage', (_req, res) => {
  try {
    const totalVerses = (db.prepare(`SELECT COUNT(*) as count FROM bible_verses WHERE version_id = 'acf'`).get() as { count: number }).count;
    const totalCommentaries = (db.prepare(`SELECT COUNT(*) as count FROM verse_commentaries`).get() as { count: number }).count;
    const percentage = totalVerses > 0 ? ((totalCommentaries / totalVerses) * 100).toFixed(2) : '0.00';

    res.json({
      totalVerses,
      totalCommentaries,
      percentage: Number(percentage),
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar métricas de cobertura.' });
  }
});

// GET /api/user/dashboard-stats: Métricas rápidas para os 4 cards da Home
app.get('/api/user/dashboard-stats', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);

  try {
    const today = new Date().toISOString().split('T')[0];

    // 1. Streak
    const stats = db.prepare(`
      SELECT current_streak, last_completed_date
      FROM user_stats
      WHERE user_identifier = ?
    `).get(userIdentifier) as { current_streak: number; last_completed_date: string | null } | undefined;

    let streak = stats?.current_streak || 0;
    const completedToday = stats?.last_completed_date === today;

    if (stats?.last_completed_date && !completedToday) {
      const lastDate = new Date(stats.last_completed_date + 'T00:00:00');
      const nowDate = new Date(today + 'T00:00:00');
      const diffDays = Math.round((nowDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays > 1) {
        streak = 0;
      }
    }

    // 2. Capítulos Lidos
    const chaptersRow = db.prepare(`
      SELECT COUNT(DISTINCT (book || '-' || chapter)) as total
      FROM reading_habits
      WHERE user_identifier = ?
    `).get(userIdentifier) as { total: number };

    // 3. Reflexões no Diário
    const notesRow = db.prepare(`
      SELECT COUNT(*) as total
      FROM user_notes
      WHERE user_identifier = ?
    `).get(userIdentifier) as { total: number };

    // 4. Áudios ouvidos (ou cacheados no sistema)
    const audioCountRow = db.prepare(`
      SELECT COUNT(*) as total
      FROM chapter_audio_cache
    `).get() as { total: number };

    // Último capítulo lido para "Continuar Leitura"
    const lastReading = db.prepare(`
      SELECT book, chapter, completed_at
      FROM reading_habits
      WHERE user_identifier = ?
      ORDER BY id DESC
      LIMIT 1
    `).get(userIdentifier) as { book: string; chapter: number; completed_at: string } | undefined;

    res.json({
      streak,
      completedToday,
      chaptersRead: chaptersRow?.total || 0,
      journalNotesCount: notesRow?.total || 0,
      audioListenedCount: Math.max(audioCountRow?.total || 0, 1),
      lastReading: lastReading || { book: 'Salmos', chapter: 23 },
    });
  } catch (error) {
    console.error('[Dashboard Stats] Erro:', error);
    res.status(500).json({ error: 'Erro ao obter métricas da dashboard.' });
  }
});

// GET /api/habits/streak: Retorna o streak atual
app.get('/api/habits/streak', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);

  try {
    const today = new Date().toISOString().split('T')[0];
    const stats = db.prepare(`
      SELECT current_streak, last_completed_date
      FROM user_stats
      WHERE user_identifier = ?
    `).get(userIdentifier) as { current_streak: number; last_completed_date: string | null } | undefined;

    const streak = stats ? stats.current_streak : 0;
    const completedToday = stats?.last_completed_date === today;

    let effectiveStreak = streak;
    if (stats?.last_completed_date && !completedToday) {
      const lastDate = new Date(stats.last_completed_date + 'T00:00:00');
      const nowDate = new Date(today + 'T00:00:00');
      const diffDays = Math.round((nowDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays > 1) {
        effectiveStreak = 0;
      }
    }

    res.json({
      streak: effectiveStreak,
      completedToday,
      lastCompletedDate: stats?.last_completed_date || null,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar streak de leitura.' });
  }
});

// POST /api/habits/complete: Conclui a leitura do capítulo e atualiza streak
app.post('/api/habits/complete', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  const { book, chapter } = req.body;
  const chapterNum = parseInt(chapter, 10);

  if (!book || Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Livro ou capítulo inválido.' });
  }

  try {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const stats = db.prepare(`
      SELECT current_streak, last_completed_date
      FROM user_stats
      WHERE user_identifier = ?
    `).get(userIdentifier) as { current_streak: number; last_completed_date: string | null } | undefined;

    let newStreak = 1;
    if (stats) {
      if (stats.last_completed_date === today) {
        newStreak = stats.current_streak;
      } else if (stats.last_completed_date === yesterday) {
        newStreak = stats.current_streak + 1;
      } else {
        newStreak = 1;
      }
    }

    const tx = db.transaction(() => {
      db.prepare(`
        INSERT OR IGNORE INTO reading_habits (user_identifier, book, chapter, completed_at)
        VALUES (?, ?, ?, ?)
      `).run(userIdentifier, book, chapterNum, today);

      db.prepare(`
        INSERT INTO user_stats (user_identifier, current_streak, last_completed_date)
        VALUES (?, ?, ?)
        ON CONFLICT(user_identifier) DO UPDATE SET
          current_streak = ?,
          last_completed_date = ?
      `).run(userIdentifier, newStreak, today, newStreak, today);
    });

    tx();

    res.json({
      success: true,
      streak: newStreak,
      completedToday: true,
      message: `Capítulo ${book} ${chapterNum} concluído com sucesso!`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao registrar hábito de leitura.' });
  }
});

// GET /api/notes/:book/:chapter: Retorna anotações do usuário para o capítulo
app.get('/api/notes/:book/:chapter', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  const { book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const notes = db.prepare(`
      SELECT id, user_identifier, book, chapter, verse, note_text, created_at, updated_at
      FROM user_notes
      WHERE user_identifier = ? AND LOWER(book) = LOWER(?) AND chapter = ?
      ORDER BY verse ASC, updated_at DESC
    `).all(userIdentifier, book, chapterNum);

    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar notas do capítulo.' });
  }
});

// POST /api/notes: Cria ou atualiza nota pessoal
app.post('/api/notes', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  const { id, book, chapter, verse, note_text } = req.body;
  const chapterNum = parseInt(chapter, 10);
  const verseNum = verse !== undefined && verse !== null ? parseInt(verse, 10) : null;

  if (!book || Number.isNaN(chapterNum) || !note_text?.trim()) {
    return res.status(400).json({ error: 'Dados da nota incompletos.' });
  }

  try {
    const now = new Date().toISOString();
    let savedNote;

    if (id) {
      db.prepare(`
        UPDATE user_notes
        SET note_text = ?, updated_at = ?
        WHERE id = ? AND user_identifier = ?
      `).run(note_text.trim(), now, id, userIdentifier);

      savedNote = db.prepare('SELECT * FROM user_notes WHERE id = ?').get(id);
    } else {
      const result = db.prepare(`
        INSERT INTO user_notes (user_identifier, book, chapter, verse, note_text, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(userIdentifier, book, chapterNum, verseNum, note_text.trim(), now, now);

      savedNote = db.prepare('SELECT * FROM user_notes WHERE id = ?').get(result.lastInsertRowid);
    }

    res.json({ success: true, note: savedNote });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao salvar nota pessoal.' });
  }
});

// DELETE /api/notes/:id: Exclui uma anotação existente
app.delete('/api/notes/:id', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido.' });
  }

  try {
    const result = db.prepare(`
      DELETE FROM user_notes
      WHERE id = ? AND user_identifier = ?
    `).run(id, userIdentifier);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Nota não encontrada.' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir nota.' });
  }
});

// GET /api/notes/my-journal: Retorna as últimas anotações para o Diário Bíblico
app.get('/api/notes/my-journal', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);

  try {
    const notes = db.prepare(`
      SELECT id, user_identifier, book, chapter, verse, note_text, created_at, updated_at
      FROM user_notes
      WHERE user_identifier = ?
      ORDER BY updated_at DESC
      LIMIT 100
    `).all(userIdentifier);

    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar diário espiritual.' });
  }
});

// GET /api/notes/export: Exporta todas as notas do usuário atual
app.get('/api/notes/export', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);

  try {
    const notes = db.prepare(`
      SELECT id, book, chapter, verse, note_text, created_at, updated_at
      FROM user_notes
      WHERE user_identifier = ?
      ORDER BY book ASC, chapter ASC, verse ASC
    `).all(userIdentifier);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="hagah-caderno-espiritual.json"`);
    res.json({
      app: 'Hagah - Diário Bíblico & Estudo',
      user: userIdentifier,
      exportedAt: new Date().toISOString(),
      totalNotes: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao exportar notas.' });
  }
});

// --- ROTAS DO ATLAS BÍBLICO (LOCAIS) ---

// GET /api/atlas/locations: Lista de locais bíblicos com filtro opcional por época
app.get('/api/atlas/locations', (req, res) => {
  const { era } = req.query;

  try {
    let query = 'SELECT id, name, ancient_name, latitude, longitude, era, description, key_verses FROM biblical_locations';
    const params: any[] = [];

    if (era && typeof era === 'string') {
      query += ' WHERE LOWER(era) = LOWER(?)';
      params.push(era.trim());
    }

    query += ' ORDER BY name ASC';

    const rows = db.prepare(query).all(...params) as any[];

    const locations = rows.map((loc) => {
      let parsedVerses: string[] = [];
      if (loc.key_verses) {
        try {
          parsedVerses = JSON.parse(loc.key_verses);
        } catch {
          parsedVerses = [];
        }
      }
      return {
        ...loc,
        key_verses: parsedVerses,
      };
    });

    res.json(locations);
  } catch (error) {
    console.error('Erro ao buscar locais bíblicos:', error);
    res.status(500).json({ error: 'Erro ao consultar locais bíblicos.' });
  }
});

// GET /api/atlas/locations/:id: Dados completos do local por ID
app.get('/api/atlas/locations/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido.' });
  }

  try {
    const loc = db.prepare(`
      SELECT id, name, ancient_name, latitude, longitude, era, description, key_verses 
      FROM biblical_locations 
      WHERE id = ?
    `).get(id) as any;

    if (!loc) {
      return res.status(404).json({ error: 'Local bíblico não encontrado.' });
    }

    let parsedVerses: string[] = [];
    if (loc.key_verses) {
      try {
        parsedVerses = JSON.parse(loc.key_verses);
      } catch {
        parsedVerses = [];
      }
    }

    res.json({
      ...loc,
      key_verses: parsedVerses,
    });
  } catch (error) {
    console.error('Erro ao buscar local bíblico:', error);
    res.status(500).json({ error: 'Erro ao consultar local bíblico.' });
  }
});

// GET /api/atlas/routes: Lista de rotas/jornadas bíblicas com filtro opcional por época
app.get('/api/atlas/routes', (req, res) => {
  const { era } = req.query;

  try {
    let query = 'SELECT id, title, biblical_character, description, era, color, coordinates, stops FROM biblical_routes';
    const params: any[] = [];

    if (era && typeof era === 'string') {
      query += ' WHERE LOWER(era) = LOWER(?)';
      params.push(era.trim());
    }

    query += ' ORDER BY id ASC';

    const rows = db.prepare(query).all(...params) as any[];

    const routes = rows.map((route) => {
      let parsedCoordinates: number[][] = [];
      let parsedStops: any[] = [];

      if (route.coordinates) {
        try {
          parsedCoordinates = JSON.parse(route.coordinates);
        } catch {
          parsedCoordinates = [];
        }
      }

      if (route.stops) {
        try {
          parsedStops = JSON.parse(route.stops);
        } catch {
          parsedStops = [];
        }
      }

      return {
        ...route,
        coordinates: parsedCoordinates,
        stops: parsedStops,
      };
    });

    res.json(routes);
  } catch (error) {
    console.error('Erro ao buscar rotas bíblicas:', error);
    res.status(500).json({ error: 'Erro ao consultar rotas bíblicas.' });
  }
});

// --- ROTAS DE CONEXÕES CRUZADAS (CROSS REFERENCES) ---

// GET /api/connections: Conexões bíblicas intertextuais
app.get('/api/connections', (req, res) => {
  const { book, chapter, verse } = req.query;

  try {
    if (book && chapter && verse !== undefined) {
      const chapterNum = parseInt(chapter as string, 10);
      const verseNum = parseInt(verse as string, 10);

      if (Number.isNaN(chapterNum) || Number.isNaN(verseNum)) {
        return res.status(400).json({ error: 'Capítulo ou versículo inválido.' });
      }

      const rows = db.prepare(`
        SELECT id, source_book, source_chapter, source_verse,
               target_book, target_chapter, target_verse,
               connection_type, title, explanation
        FROM cross_references
        WHERE (LOWER(source_book) = LOWER(?) AND source_chapter = ? AND source_verse = ?)
           OR (LOWER(target_book) = LOWER(?) AND target_chapter = ? AND target_verse = ?)
        ORDER BY id ASC
      `).all(
        (book as string).trim(), chapterNum, verseNum,
        (book as string).trim(), chapterNum, verseNum
      );

      return res.json(rows);
    }

    // Se não passar parâmetros, retorna as últimas 50 conexões
    const recent = db.prepare(`
      SELECT id, source_book, source_chapter, source_verse,
             target_book, target_chapter, target_verse,
             connection_type, title, explanation
      FROM cross_references
      ORDER BY id DESC
      LIMIT 50
    `).all();

    res.json(recent);
  } catch (error) {
    console.error('Erro ao buscar conexões bíblicas:', error);
    res.status(500).json({ error: 'Erro ao consultar conexões cruzadas.' });
  }
});

// --- ROTAS DE ACONSELHAMENTO BÍBLICO (HAGAH CONSELHEIRO) ---

// GET /api/counseling/categories: Categorias distintas cadastradas
app.get('/api/counseling/categories', (_req, res) => {
  try {
    const rows = db.prepare('SELECT DISTINCT category FROM counseling_studies ORDER BY category ASC').all() as { category: string }[];
    const categories = rows.map((r) => r.category);
    res.json(categories);
  } catch (error) {
    console.error('Erro ao buscar categorias de aconselhamento:', error);
    res.status(500).json({ error: 'Erro ao buscar categorias de aconselhamento.' });
  }
});

// GET /api/counseling/studies: Lista de estudos com filtros opcionais (?book=... ou ?category=...)
app.get('/api/counseling/studies', (req, res) => {
  const { book, category } = req.query;

  try {
    let query = 'SELECT id, book, chapter, theme, category, pain_diagnosis, biblical_counsel, pastoral_steps, guided_prayer FROM counseling_studies';
    const params: any[] = [];
    const whereClauses: string[] = [];

    if (book && typeof book === 'string') {
      whereClauses.push('LOWER(book) = LOWER(?)');
      params.push(book.trim());
    }

    if (category && typeof category === 'string' && category.trim() !== 'Todas') {
      whereClauses.push('LOWER(category) = LOWER(?)');
      params.push(category.trim());
    }

    if (whereClauses.length > 0) {
      query += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    query += ' ORDER BY id ASC';

    const rows = db.prepare(query).all(...params) as any[];

    const studies = rows.map((study) => {
      let parsedSteps: string[] = [];
      if (study.pastoral_steps) {
        try {
          parsedSteps = JSON.parse(study.pastoral_steps);
        } catch {
          parsedSteps = [];
        }
      }
      return {
        ...study,
        pastoral_steps: parsedSteps,
      };
    });

    res.json(studies);
  } catch (error) {
    console.error('Erro ao buscar estudos de aconselhamento:', error);
    res.status(500).json({ error: 'Erro ao consultar estudos de aconselhamento.' });
  }
});

// GET /api/counseling/study/:book/:chapter: Estudo específico por livro e capítulo
app.get('/api/counseling/study/:book/:chapter', (req, res) => {
  const { book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const row = db.prepare(`
      SELECT id, book, chapter, theme, category, pain_diagnosis, biblical_counsel, pastoral_steps, guided_prayer
      FROM counseling_studies
      WHERE LOWER(book) = LOWER(?) AND chapter = ?
    `).get(book.trim(), chapterNum) as any;

    if (!row) {
      return res.status(404).json({ error: 'Estudo de aconselhamento não encontrado para este capítulo.' });
    }

    let parsedSteps: string[] = [];
    if (row.pastoral_steps) {
      try {
        parsedSteps = JSON.parse(row.pastoral_steps);
      } catch {
        parsedSteps = [];
      }
    }

    res.json({
      ...row,
      pastoral_steps: parsedSteps,
    });
  } catch (error) {
    console.error('Erro ao buscar estudo de aconselhamento:', error);
    res.status(500).json({ error: 'Erro ao consultar estudo de aconselhamento.' });
  }
});

// GET /api/counseling/verses/:book/:chapter: Todas as notas de versículos de um capítulo
app.get('/api/counseling/verses/:book/:chapter', (req, res) => {
  const { book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const rows = db.prepare(`
      SELECT id, book, chapter, verse, title, note, practical_application
      FROM counseling_verse_notes
      WHERE LOWER(book) = LOWER(?) AND chapter = ?
      ORDER BY verse ASC
    `).all(book.trim(), chapterNum) as any[];

    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar notas de versículos de aconselhamento:', error);
    res.status(500).json({ error: 'Erro ao consultar notas de aconselhamento por versículo.' });
  }
});

// GET /api/counseling/verse/:book/:chapter/:verse: Nota específica de um versículo
app.get('/api/counseling/verse/:book/:chapter/:verse', (req, res) => {
  const { book, chapter, verse } = req.params;
  const chapterNum = parseInt(chapter, 10);
  const verseNum = parseInt(verse, 10);

  if (Number.isNaN(chapterNum) || Number.isNaN(verseNum)) {
    return res.status(400).json({ error: 'Capítulo ou versículo inválido.' });
  }

  try {
    const row = db.prepare(`
      SELECT id, book, chapter, verse, title, note, practical_application
      FROM counseling_verse_notes
      WHERE LOWER(book) = LOWER(?) AND chapter = ? AND verse = ?
    `).get(book.trim(), chapterNum, verseNum) as any;

    if (!row) {
      return res.status(404).json({ error: 'Nota de versículo não encontrada.' });
    }

    res.json(row);
  } catch (error) {
    console.error('Erro ao buscar nota de versículo de aconselhamento:', error);
    res.status(500).json({ error: 'Erro ao consultar nota de versículo.' });
  }
});

// --- ROTAS DE ESTUDOS EXPOSITIVOS POR SEÇÕES (LIVROS BÍBLICOS) ---

const CANONICAL_BOOKS_ORDER = [
  // Pentateuco
  'Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio',
  // Históricos
  'Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis',
  '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Ester',
  // Poéticos
  'Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cânticos',
  // Profetas Maiores
  'Isaías', 'Jeremias', 'Lamentações', 'Ezequiel', 'Daniel',
  // Profetas Menores
  'Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miqueias',
  'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias',
  // Novo Testamento
  'Mateus', 'Marcos', 'Lucas', 'João', 'Atos',
  'Romanos', '1 Coríntios', '2 Coríntios', 'Gálatas', 'Efésios', 'Filipenses', 'Colossenses',
  '1 Tessalonicenses', '2 Tessalonicenses', '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom',
  'Hebreus', 'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas', 'Apocalipse'
];

// GET /api/expositions/books: Lista de livros com estudos expositivos cadastrados ordenados canonicamente
app.get('/api/expositions/books', (_req, res) => {
  try {
    const rows = db.prepare(`
      SELECT DISTINCT book
      FROM book_expositions
    `).all() as { book: string }[];

    const existingBooks = new Set(rows.map((r) => r.book));
    // Filtra e mantém rigorosamente a ordem canônica (suportando Cânticos / Cantares e Oséias / Oseias)
    const orderedBooks = CANONICAL_BOOKS_ORDER.map((b) => {
      if (b === 'Cânticos') {
        if (existingBooks.has('Cantares')) return 'Cantares';
        if (existingBooks.has('Cantares de Salomão')) return 'Cantares de Salomão';
        if (existingBooks.has('Cânticos')) return 'Cânticos';
        return null;
      }
      if (b === 'Oséias') {
        if (existingBooks.has('Oseias')) return 'Oseias';
        if (existingBooks.has('Oséias')) return 'Oséias';
        return null;
      }
      if (b === 'Amós') {
        if (existingBooks.has('Amós')) return 'Amós';
        if (existingBooks.has('Amos')) return 'Amos';
        return null;
      }
      if (b === 'Miqueias') {
        if (existingBooks.has('Miqueias')) return 'Miqueias';
        if (existingBooks.has('Miquéias')) return 'Miquéias';
        return null;
      }
      return existingBooks.has(b) ? b : null;
    }).filter((b): b is string => b !== null);

    res.json(orderedBooks);
  } catch (error) {
    console.error('Erro ao buscar livros disponíveis com estudo expositivo:', error);
    res.status(500).json({ error: 'Erro ao consultar livros disponíveis.' });
  }
});

function matchesBook(bookInDb: string, searchBook: string): boolean {
  const norm = (str: string) => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const b1 = norm(bookInDb);
  const b2 = norm(searchBook);

  if (b1 === b2) return true;

  const isCantaresGroup = (b: string) => b === 'cantares' || b === 'cantares de salomao' || b === 'canticos' || b === 'cantico dos canticos';
  if (isCantaresGroup(b1) && isCantaresGroup(b2)) {
    return true;
  }

  return false;
}

// GET /api/expositions/chapters/:book: Lista de capítulos com estudos cadastrados para o livro
app.get('/api/expositions/chapters/:book', (req, res) => {
  const { book } = req.params;

  try {
    const rows = db.prepare(`
      SELECT book, chapter
      FROM book_expositions
      ORDER BY chapter ASC
    `).all() as { book: string; chapter: number }[];

    const chapters = Array.from(
      new Set(
        rows
          .filter((r) => matchesBook(r.book, book))
          .map((r) => r.chapter)
      )
    ).sort((a, b) => a - b);

    res.json(chapters);
  } catch (error) {
    console.error('Erro ao buscar capítulos disponíveis com estudo expositivo:', error);
    res.status(500).json({ error: 'Erro ao consultar capítulos disponíveis.' });
  }
});

// GET /api/expositions/:book/:chapter: Seções expositivas do capítulo ordenadas por section_order ASC
app.get('/api/expositions/:book/:chapter', (req, res) => {
  const { book, chapter } = req.params;
  const chapterNum = parseInt(chapter, 10);

  if (Number.isNaN(chapterNum)) {
    return res.status(400).json({ error: 'Capítulo inválido.' });
  }

  try {
    const rows = db.prepare(`
      SELECT id, book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
      FROM book_expositions
      WHERE chapter = ?
      ORDER BY section_order ASC
    `).all(chapterNum) as any[];

    const matchedRows = rows.filter((r) => matchesBook(r.book, book));

    res.json(matchedRows);
  } catch (error) {
    console.error('Erro ao buscar seções expositivas do livro:', error);
    res.status(500).json({ error: 'Erro ao consultar estudos expositivos.' });
  }
});

// --- ROTAS DE ESTUDOS BÍBLICOS TEMÁTICOS (THEMATIC STUDIES) ---

// GET /api/thematic-studies: Lista todos os estudos bíblicos temáticos com contagem de módulos e progresso
app.get('/api/thematic-studies', (req, res) => {
  const userIdentifier = getActiveUserIdentifier(req);
  try {
    const studies = db.prepare(`
      SELECT s.*,
             (SELECT COUNT(*) FROM thematic_modules m WHERE m.study_id = s.id) as modules_count,
             (
               SELECT COUNT(*)
               FROM thematic_modules m
               INNER JOIN user_study_notes n
                 ON n.module_id = m.id
                AND n.user_identifier = ?
                AND n.completed = 1
               WHERE m.study_id = s.id
             ) as completed_modules_count
      FROM thematic_studies s
      ORDER BY s.is_featured DESC, s.id ASC
    `).all(userIdentifier) as any[];

    const parsedStudies = studies.map((s) => {
      let parsedBooks: string[] = [];
      if (s.key_books) {
        try {
          parsedBooks = JSON.parse(s.key_books);
        } catch {
          parsedBooks = [];
        }
      }
      return {
        ...s,
        key_books: parsedBooks,
      };
    });

    res.json(parsedStudies);
  } catch (error) {
    console.error('Erro ao buscar estudos temáticos:', error);
    res.status(500).json({ error: 'Erro ao consultar catálogo de estudos bíblicos.' });
  }
});

// GET /api/thematic-studies/notes/:studyId: Retorna todas as anotações e progresso dos módulos de uma jornada
app.get('/api/thematic-studies/notes/:studyId', (req, res) => {
  const studyId = parseInt(req.params.studyId, 10);
  const userIdentifier = getActiveUserIdentifier(req);

  if (Number.isNaN(studyId)) {
    return res.status(400).json({ error: 'ID de estudo inválido.' });
  }

  try {
    const rows = db.prepare(`
      SELECT n.module_id, n.notes, n.completed, n.updated_at, m.module_order, m.title, m.day_label
      FROM thematic_modules m
      LEFT JOIN user_study_notes n
        ON n.module_id = m.id
       AND n.user_identifier = ?
      WHERE m.study_id = ?
      ORDER BY m.module_order ASC
    `).all(userIdentifier, studyId) as any[];

    res.json(
      rows.map((r) => ({
        module_id: r.module_id,
        module_order: r.module_order,
        title: r.title,
        day_label: r.day_label || null,
        notes: r.notes || '',
        completed: r.completed === 1 ? 1 : 0,
        updated_at: r.updated_at || null,
      }))
    );
  } catch (error) {
    console.error('Erro ao buscar caderno da jornada:', error);
    res.status(500).json({ error: 'Erro ao carregar anotações do estudo.' });
  }
});

// PUT /api/thematic-studies/notes/:moduleId: Salva anotação pessoal e/ou conclusão de um módulo
app.put('/api/thematic-studies/notes/:moduleId', (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const userIdentifier = getActiveUserIdentifier(req);
  const { notes, completed } = req.body as { notes?: string; completed?: boolean | number };

  if (Number.isNaN(moduleId)) {
    return res.status(400).json({ error: 'ID de módulo inválido.' });
  }

  try {
    const existing = db.prepare(`
      SELECT notes, completed
      FROM user_study_notes
      WHERE user_identifier = ? AND module_id = ?
    `).get(userIdentifier, moduleId) as { notes: string; completed: number } | undefined;

    const nextNotes = typeof notes === 'string' ? notes : existing?.notes ?? '';
    const nextCompleted =
      completed !== undefined ? (completed ? 1 : 0) : existing?.completed ?? 0;

    db.prepare(`
      INSERT INTO user_study_notes (user_identifier, module_id, notes, completed, updated_at)
      VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(user_identifier, module_id) DO UPDATE SET
        notes = excluded.notes,
        completed = excluded.completed,
        updated_at = CURRENT_TIMESTAMP
    `).run(userIdentifier, moduleId, nextNotes, nextCompleted);

    const saved = db.prepare(`
      SELECT module_id, notes, completed, updated_at
      FROM user_study_notes
      WHERE user_identifier = ? AND module_id = ?
    `).get(userIdentifier, moduleId);

    res.json(saved);
  } catch (error) {
    console.error('Erro ao salvar nota/progresso do módulo:', error);
    res.status(500).json({ error: 'Erro ao salvar progresso do estudo.' });
  }
});

// GET /api/thematic-studies/:id: Retorna o estudo temático completo com seus módulos (por ID ou slug)
app.get('/api/thematic-studies/:id', (req, res) => {
  const { id } = req.params;
  const numericId = parseInt(id, 10);
  const userIdentifier = getActiveUserIdentifier(req);

  try {
    const study = (!Number.isNaN(numericId) && String(numericId) === id.trim()
      ? db.prepare('SELECT * FROM thematic_studies WHERE id = ?').get(numericId)
      : db.prepare('SELECT * FROM thematic_studies WHERE LOWER(slug) = LOWER(?)').get(id.trim())) as any;

    if (!study) {
      return res.status(404).json({ error: 'Estudo bíblico temático não encontrado.' });
    }

    let parsedBooks: string[] = [];
    if (study.key_books) {
      try {
        parsedBooks = JSON.parse(study.key_books);
      } catch {
        parsedBooks = [];
      }
    }

    const modules = db.prepare(`
      SELECT m.id, m.study_id, m.module_order, m.title, m.subtitle, m.biblical_references,
             m.exegetical_content, m.theological_synthesis, m.practical_application, m.atlas_points,
             m.deep_content, m.glossary_json, m.day_label, m.estimated_days,
             n.notes as user_notes, n.completed as user_completed, n.updated_at as user_updated_at
      FROM thematic_modules m
      LEFT JOIN user_study_notes n
        ON n.module_id = m.id
       AND n.user_identifier = ?
      WHERE m.study_id = ?
      ORDER BY m.module_order ASC
    `).all(userIdentifier, study.id) as any[];

    const parsedModules = modules.map((m) => {
      let refs: string[] = [];
      let atlasPoints: any[] = [];
      let glossary: any[] = [];
      if (m.biblical_references) {
        try {
          refs = JSON.parse(m.biblical_references);
        } catch {
          refs = [];
        }
      }
      if (m.atlas_points) {
        try {
          atlasPoints = JSON.parse(m.atlas_points);
        } catch {
          atlasPoints = [];
        }
      }
      if (m.glossary_json) {
        try {
          const parsedGlossary = JSON.parse(m.glossary_json);
          if (Array.isArray(parsedGlossary)) {
            glossary = parsedGlossary;
          }
        } catch {
          glossary = [];
        }
      }
      return {
        ...m,
        biblical_references: refs,
        atlas_points: atlasPoints,
        glossary: glossary,
        user_notes: m.user_notes || '',
        user_completed: m.user_completed === 1 ? 1 : 0,
      };
    });

    res.json({
      ...study,
      key_books: parsedBooks,
      modules: parsedModules,
    });
  } catch (error) {
    console.error('Erro ao buscar detalhes do estudo temático:', error);
    res.status(500).json({ error: 'Erro ao carregar estudo bíblico temático.' });
  }
});

// Em Produção: Servir frontend compilado em /client/dist com fallback SPA
const clientDistPath = path.resolve(process.cwd(), 'client', 'dist');

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));

  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Hagah server running on http://localhost:${PORT}`);
});



