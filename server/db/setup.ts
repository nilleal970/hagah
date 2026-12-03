import db from './index.js';

export function setupDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS bible_versions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      abbreviation TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bible_verses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      version_id TEXT NOT NULL,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse INTEGER NOT NULL,
      text TEXT NOT NULL,
      UNIQUE(version_id, book, chapter, verse),
      FOREIGN KEY (version_id) REFERENCES bible_versions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS verse_commentaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse INTEGER NOT NULL,
      historical_context TEXT,
      exegetical_meaning TEXT,
      practical_application TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(book, chapter, verse)
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      profile_preferences TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reading_habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_identifier TEXT DEFAULT 'guest',
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      completed_at DATE NOT NULL DEFAULT (DATE('now')),
      UNIQUE(user_identifier, book, chapter, completed_at)
    );

    CREATE TABLE IF NOT EXISTS user_stats (
      user_identifier TEXT PRIMARY KEY,
      current_streak INTEGER DEFAULT 0,
      last_completed_date DATE
    );

    CREATE TABLE IF NOT EXISTS user_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_identifier TEXT DEFAULT 'guest',
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse INTEGER,
      note_text TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS chapter_audio_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      version TEXT NOT NULL,
      audio_url TEXT NOT NULL,
      duration_seconds INTEGER,
      narrator TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(book, chapter, version)
    );

    CREATE INDEX IF NOT EXISTS idx_bible_verses_lookup 
      ON bible_verses(version_id, book, chapter, verse);

    CREATE INDEX IF NOT EXISTS idx_chapter_audio_cache_lookup
      ON chapter_audio_cache(book, chapter, version);

    CREATE INDEX IF NOT EXISTS idx_verse_commentaries_lookup 
      ON verse_commentaries(book, chapter, verse);

    CREATE INDEX IF NOT EXISTS idx_reading_habits_user_date 
      ON reading_habits(user_identifier, completed_at);

    CREATE INDEX IF NOT EXISTS idx_user_notes_lookup 
      ON user_notes(user_identifier, book, chapter);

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

    CREATE TABLE IF NOT EXISTS book_expositions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      section_order INTEGER NOT NULL,
      section_title TEXT NOT NULL,
      verse_range TEXT NOT NULL,
      biblical_text TEXT,
      exposition TEXT NOT NULL,
      life_application TEXT NOT NULL,
      UNIQUE(book, chapter, section_order)
    );

    CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
      ON book_expositions(book, chapter, section_order);

    CREATE INDEX IF NOT EXISTS idx_users_email 
      ON users(email);
  `);

  console.log('✅ SQLite schema initialized successfully in Hagah database.');
}

if (process.argv[1] && process.argv[1].endsWith('setup.ts')) {
  setupDatabase();
}
