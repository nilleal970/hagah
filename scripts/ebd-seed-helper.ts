import Database from 'better-sqlite3';
import path from 'path';

export interface EbdGlossaryItem {
  term: string;
  original: string;
  strong: string;
  definition: string;
}

export interface EbdAtlasPoint {
  name: string;
  ancient_name?: string;
  lat: number;
  lng: number;
  era: string;
  description: string;
  key_verses: string[];
}

export interface EbdModuleInput {
  module_order: number;
  day_label: string;
  estimated_days: string;
  title: string;
  subtitle: string;
  biblical_references: string[];
  exegetical_content: string;
  deep_content: string;
  glossary: EbdGlossaryItem[];
  theological_synthesis: string;
  practical_application: string;
  atlas_points: EbdAtlasPoint[];
}

export interface EbdStudyInput {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  era: string;
  description: string;
  cover_badge: string;
  estimated_time: string;
  key_books: string[];
  is_featured: number;
  modules: EbdModuleInput[];
}

export function upsertEbdStudy(study: EbdStudyInput): void {
  const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
  const db = new Database(DB_PATH);

  // Garantir colunas opcionais em thematic_modules e tabela user_study_notes
  const existingCols = (
    db.prepare('PRAGMA table_info(thematic_modules)').all() as Array<{ name: string }>
  ).map((c) => c.name);

  if (!existingCols.includes('deep_content')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN deep_content TEXT');
  }
  if (!existingCols.includes('glossary_json')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN glossary_json TEXT');
  }
  if (!existingCols.includes('day_label')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN day_label TEXT');
  }
  if (!existingCols.includes('estimated_days')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN estimated_days TEXT');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS user_study_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_identifier TEXT NOT NULL DEFAULT 'guest',
      module_id INTEGER NOT NULL,
      notes TEXT DEFAULT '',
      completed INTEGER DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_identifier, module_id)
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_user_study_notes_user_module
      ON user_study_notes(user_identifier, module_id);
  `);

  const checkLocation = db.prepare(
    'SELECT id FROM biblical_locations WHERE LOWER(name) = LOWER(?)'
  );
  const insertLocation = db.prepare(`
    INSERT INTO biblical_locations (name, ancient_name, latitude, longitude, era, description, key_verses)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const runTx = db.transaction(() => {
    const existing = db
      .prepare('SELECT id FROM thematic_studies WHERE slug = ?')
      .get(study.slug) as { id: number } | undefined;

    let studyId: number;
    const keyBooksJson = JSON.stringify(study.key_books);

    if (existing) {
      studyId = existing.id;
      db.prepare(`
        UPDATE thematic_studies
        SET title = ?, subtitle = ?, category = ?, era = ?, description = ?,
            cover_badge = ?, estimated_time = ?, key_books = ?, is_featured = ?
        WHERE id = ?
      `).run(
        study.title,
        study.subtitle,
        study.category,
        study.era,
        study.description,
        study.cover_badge,
        study.estimated_time,
        keyBooksJson,
        study.is_featured,
        studyId
      );
      console.log(`🔄 Jornada atualizada (id=${studyId}): ${study.title}`);
    } else {
      const info = db
        .prepare(`
          INSERT INTO thematic_studies (
            slug, title, subtitle, category, era, description,
            cover_badge, estimated_time, key_books, is_featured
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `)
        .run(
          study.slug,
          study.title,
          study.subtitle,
          study.category,
          study.era,
          study.description,
          study.cover_badge,
          study.estimated_time,
          keyBooksJson,
          study.is_featured
        );
      studyId = Number(info.lastInsertRowid);
      console.log(`✨ Nova jornada inserida (id=${studyId}): ${study.title}`);
    }

    const findMod = db.prepare(
      'SELECT id FROM thematic_modules WHERE study_id = ? AND module_order = ?'
    );
    const insertMod = db.prepare(`
      INSERT INTO thematic_modules (
        study_id, module_order, day_label, estimated_days, title, subtitle,
        biblical_references, exegetical_content, deep_content, glossary_json,
        theological_synthesis, practical_application, atlas_points
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const updateMod = db.prepare(`
      UPDATE thematic_modules
      SET day_label = ?, estimated_days = ?, title = ?, subtitle = ?,
          biblical_references = ?, exegetical_content = ?, deep_content = ?,
          glossary_json = ?, theological_synthesis = ?, practical_application = ?,
          atlas_points = ?
      WHERE id = ?
    `);

    for (const mod of study.modules) {
      const existingMod = findMod.get(studyId, mod.module_order) as { id: number } | undefined;
      const refsJson = JSON.stringify(mod.biblical_references);
      const glossaryJson = JSON.stringify(mod.glossary);
      const atlasJson = JSON.stringify(mod.atlas_points);

      if (existingMod) {
        updateMod.run(
          mod.day_label,
          mod.estimated_days,
          mod.title,
          mod.subtitle,
          refsJson,
          mod.exegetical_content,
          mod.deep_content,
          glossaryJson,
          mod.theological_synthesis,
          mod.practical_application,
          atlasJson,
          existingMod.id
        );
        console.log(`   🔄 ${mod.day_label} preservada/atualizada (id=${existingMod.id}): ${mod.title}`);
      } else {
        insertMod.run(
          studyId,
          mod.module_order,
          mod.day_label,
          mod.estimated_days,
          mod.title,
          mod.subtitle,
          refsJson,
          mod.exegetical_content,
          mod.deep_content,
          glossaryJson,
          mod.theological_synthesis,
          mod.practical_application,
          atlasJson
        );
        console.log(`   📘 ${mod.day_label} inserida: ${mod.title}`);
      }

      for (const pt of mod.atlas_points) {
        try {
          const existsLoc = checkLocation.get(pt.name);
          if (!existsLoc) {
            insertLocation.run(
              pt.name,
              pt.ancient_name || null,
              pt.lat,
              pt.lng,
              pt.era || study.era,
              pt.description,
              JSON.stringify(pt.key_verses || [])
            );
          }
        } catch {}
      }
    }

    db.prepare('DELETE FROM thematic_modules WHERE study_id = ? AND module_order > ?').run(
      studyId,
      study.modules.length
    );
  });

  runTx();
  db.close();
}
