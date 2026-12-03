import 'dotenv/config';
import Database from 'better-sqlite3';
import path from 'path';
import { execSync } from 'child_process';
import { GoogleGenAI, Type } from '@google/genai';
import { GENESIS_1_GOLD_SECTION } from './seed-exposition-genesis-1-gold.js';

/**
 * Gerador em Lote de Exposições Bíblicas no Padrão Ouro (8 Seções Estruturadas)
 *
 * Uso:
 *   npx tsx scripts/generate-expositions-batch.ts --book="Gênesis" --start=1 --end=5
 *   npx tsx scripts/generate-expositions-batch.ts --book="Gênesis" --start=2 --end=3 --dry-run
 *   npx tsx scripts/generate-expositions-batch.ts --book="Salmos" --start=23 --end=23 --sync-vps
 *
 * Opções:
 *   --book="Nome"   Nome do livro bíblico em português (ex.: "Gênesis", "Salmos", "Romanos")
 *   --start=N       Capítulo inicial (padrão: 1)
 *   --end=N         Capítulo final (padrão: igual a --start)
 *   --version=COD   Versão bíblica base na tabela bible_verses (padrão: NVI)
 *   --model=MODEL   Modelo Gemini (padrão: gemini-2.5-flash)
 *   --dry-run       Valida parâmetros, leitura de versículos e prompt sem chamar a API nem cobrar tokens
 *   --sync-vps      Sincroniza os capítulos gerados com o SQLite da VPS e reinicia o PM2
 */

interface CliArgs {
  book: string;
  start: number;
  end: number;
  version: string;
  model: string;
  dryRun: boolean;
  syncVps: boolean;
}

interface GeneratedSection {
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

function parseCliArgs(argv: string[]): CliArgs {
  const args: Record<string, string | boolean> = {};
  for (const raw of argv.slice(2)) {
    if (raw.startsWith('--')) {
      const [key, ...rest] = raw.slice(2).split('=');
      args[key] = rest.length > 0 ? rest.join('=').replace(/^["']|["']$/g, '') : true;
    }
  }

  const book = typeof args.book === 'string' && args.book.trim() ? args.book.trim() : 'Gênesis';
  const start = Math.max(1, parseInt(String(args.start || '1'), 10) || 1);
  const end = Math.max(start, parseInt(String(args.end || String(start)), 10) || start);
  const version = typeof args.version === 'string' && args.version.trim() ? args.version.trim() : 'NVI';
  const model =
    typeof args.model === 'string' && args.model.trim()
      ? args.model.trim()
      : process.env.GEMINI_EXPOSITION_MODEL || 'gemini-2.5-flash';

  return {
    book,
    start,
    end,
    version,
    model,
    dryRun: Boolean(args['dry-run']),
    syncVps: Boolean(args['sync-vps']),
  };
}

function getChapterTextFromDb(
  db: Database.Database,
  book: string,
  chapter: number,
  preferredVersion: string
): { versionUsed: string; verses: Array<{ verse: number; text: string }> } {
  const tryVersions = [preferredVersion, 'NVI', 'ACF', 'ARA', 'BKJ'];
  for (const ver of tryVersions) {
    const rows = db
      .prepare(
        `SELECT verse, text FROM bible_verses
         WHERE LOWER(book) = LOWER(?) AND chapter = ? AND UPPER(version_id) = UPPER(?)
         ORDER BY verse ASC`
      )
      .all(book, chapter, ver) as Array<{ verse: number; text: string }>;

    if (rows.length > 0) {
      return { versionUsed: ver, verses: rows };
    }
  }

  // Fallback: qualquer versão disponível no SQLite
  const anyRow = db
    .prepare(
      `SELECT version_id FROM bible_verses WHERE LOWER(book) = LOWER(?) AND chapter = ? LIMIT 1`
    )
    .get(book, chapter) as { version_id: string } | undefined;

  if (anyRow) {
    const rows = db
      .prepare(
        `SELECT verse, text FROM bible_verses
         WHERE LOWER(book) = LOWER(?) AND chapter = ? AND version_id = ?
         ORDER BY verse ASC`
      )
      .all(book, chapter, anyRow.version_id) as Array<{ verse: number; text: string }>;
    return { versionUsed: anyRow.version_id, verses: rows };
  }

  return { versionUsed: preferredVersion, verses: [] };
}

const chapterExpositionSchema = {
  type: Type.OBJECT,
  properties: {
    sections: {
      type: Type.ARRAY,
      description: 'Lista de seções expositivas cobrindo o capítulo inteiro (normalmente 1 a 3 blocos de sentido).',
      items: {
        type: Type.OBJECT,
        properties: {
          section_order: { type: Type.INTEGER },
          section_title: { type: Type.STRING },
          verse_range: { type: Type.STRING, description: 'Ex: "1-2" ou "1-15"' },
          biblical_text: { type: Type.STRING, description: 'Texto bíblico ou resumo fiel dos versículos da seção.' },
          exposition: {
            type: Type.STRING,
            description:
              'Exposição completa em Markdown seguindo rigorosamente as 8 seções do padrão ouro (incluindo termos em hebraico/grego, tabelas Markdown e esboço homilético).',
          },
          life_application: {
            type: Type.STRING,
            description: 'Síntese pastoral prática em 1 parágrafo objetivo para o cartão de aplicação.',
          },
        },
        required: [
          'section_order',
          'section_title',
          'verse_range',
          'biblical_text',
          'exposition',
          'life_application',
        ],
      },
    },
  },
  required: ['sections'],
};

function buildFewShotPrompt(
  book: string,
  chapter: number,
  verses: Array<{ verse: number; text: string }>
): string {
  const versesBlock =
    verses.length > 0
      ? verses.map((v) => `${v.verse}. ${v.text}`).join('\n')
      : `(Utilize o texto bíblico canônico fiel de ${book} ${chapter}.)`;

  return `Você é um comentarista bíblico exegético, teológico e pastoral de excelência para a plataforma Hagah Bíblia.

Sua tarefa é produzir a **Exposição Bíblica & Significado** para **${book}, capítulo ${chapter}**, dividindo o capítulo em blocos naturais de sentido (1 a 3 seções cobrindo todos os versículos) e seguindo **rigorosamente** o padrão ouro de 8 seções abaixo.

=== MODELO OURO OBRIGATÓRIO (FEW-SHOT — Gênesis 1:1-2) ===
Título: ${GENESIS_1_GOLD_SECTION.section_title}
Versículos: ${GENESIS_1_GOLD_SECTION.verse_range}
Conteúdo Markdown de referência (campo "exposition"):
${GENESIS_1_GOLD_SECTION.exposition}
=== FIM DO MODELO OURO ===

REGRAS EDITORIALMENTE OBRIGATÓRIAS:
1. Cada seção deve conter exatamente as 8 divisões em Markdown limpo:
   - \`## 1. Contexto histórico e literário\`
   - \`## 2. Exposição exegética do texto frase a frase\` (com termos em hebraico ou grego entre crases \`...\`, transliteração em itálico e pelo menos uma tabela comparativa Markdown \`| col | col |\`)
   - \`## 3. Significado teológico\` (com tabela doutrinária Markdown)
   - \`## 4. Conexão cristológica e redentiva\`
   - \`## 5. Aplicação prática e espiritual\` (lista com marcadores \`-\`)
   - \`## 6. Verdade central do texto\` (em bloco de citação \`> **...**\`)
   - \`## 7. Esboço homilético\` (com tabela de divisões I a V)
   - \`## 8. Conclusão expositiva\`
2. Inclua linhas de \`**Referências correlatas:** ...\` nas seções 1, 2 e 4.
3. Escreva em português claro, pastoral, profundo e acessível, sem jargões obscuros sem explicação.
4. Deixe sempre uma linha em branco entre títulos (\`##\`, \`###\`), parágrafos, citações e tabelas.

TEXTO BÍBLICO DE ${book.toUpperCase()} ${chapter}:
${versesBlock}`;
}

async function main() {
  const cli = parseCliArgs(process.argv);
  const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
  const db = new Database(DB_PATH);

  console.log(`\n📖 Hagah Bíblia — Gerador em Lote de Exposições (Padrão Ouro 8 Seções)`);
  console.log(`   Livro: ${cli.book} | Capítulos: ${cli.start} a ${cli.end} | Modelo: ${cli.model}`);
  console.log(`   Banco SQLite: ${DB_PATH}`);
  console.log(`   Modo: ${cli.dryRun ? 'DRY-RUN (teste seco sem chamar API)' : 'PRODUÇÃO (chamada Gemini API)'}\n`);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!cli.dryRun && !apiKey) {
    console.error('❌ GEMINI_API_KEY não encontrada no arquivo .env.');
    db.close();
    process.exit(1);
  }

  const ai = !cli.dryRun && apiKey ? new GoogleGenAI({ apiKey }) : null;

  const upsertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(book, chapter, section_order) DO UPDATE SET
      section_title = excluded.section_title,
      verse_range = excluded.verse_range,
      biblical_text = excluded.biblical_text,
      exposition = excluded.exposition,
      life_application = excluded.life_application
  `);

  const generatedPayloadForSync: Array<{ book: string; chapter: number; sections: GeneratedSection[] }> = [];

  for (let ch = cli.start; ch <= cli.end; ch++) {
    const { versionUsed, verses } = getChapterTextFromDb(db, cli.book, ch, cli.version);
    const prompt = buildFewShotPrompt(cli.book, ch, verses);

    if (cli.dryRun) {
      console.log(
        `🧪 [DRY-RUN] ${cli.book} ${ch}: ${verses.length} versículos carregados (${versionUsed}) | Prompt: ${prompt.length} caracteres (~${Math.ceil(prompt.length / 4)} tokens).`
      );
      continue;
    }

    console.log(`⏳ Gerando exposição padrão ouro para ${cli.book} ${ch} (${verses.length} versículos, ${versionUsed})...`);

    const response = await ai!.models.generateContent({
      model: cli.model,
      contents: prompt,
      config: {
        temperature: 0.3,
        responseMimeType: 'application/json',
        responseSchema: chapterExpositionSchema,
      },
    });

    const rawJson = response.text?.trim() || '{"sections":[]}';
    const parsed = JSON.parse(rawJson) as { sections: GeneratedSection[] };

    if (!Array.isArray(parsed.sections) || parsed.sections.length === 0) {
      console.warn(`⚠️ Nenhuma seção retornada para ${cli.book} ${ch}. Pulando.`);
      continue;
    }

    const saveTx = db.transaction((secs: GeneratedSection[]) => {
      for (const sec of secs) {
        upsertStmt.run(
          cli.book,
          ch,
          sec.section_order,
          sec.section_title,
          sec.verse_range,
          sec.biblical_text,
          sec.exposition,
          sec.life_application
        );
      }
    });

    saveTx(parsed.sections);
    generatedPayloadForSync.push({ book: cli.book, chapter: ch, sections: parsed.sections });
    console.log(`✅ ${cli.book} ${ch} salvo no SQLite local (${parsed.sections.length} seções).`);
  }

  db.close();

  if (cli.dryRun) {
    console.log('\n✅ Teste seco concluído com sucesso! Nenhuma chamada paga foi disparada.');
    console.log(
      `💡 Para executar de verdade, remova --dry-run:\n   npx tsx scripts/generate-expositions-batch.ts --book="${cli.book}" --start=${cli.start} --end=${cli.end}\n`
    );
    return;
  }

  if (cli.syncVps && generatedPayloadForSync.length > 0) {
    console.log('\n🚀 Sincronizando capítulos gerados com a VPS...');
    const tmpJson = path.resolve(process.cwd(), 'scripts', '.last-batch-expositions.json');
    const fs = await import('fs');
    fs.writeFileSync(tmpJson, JSON.stringify(generatedPayloadForSync, null, 2), 'utf8');

    const keyPath = path.join(process.env.USERPROFILE || process.env.HOME || '', '.ssh', '970tech_achados');
    const remoteHost = 'root@143.95.209.96';
    const sshPort = '22022';

    try {
      execSync(
        `scp -i "${keyPath}" -P ${sshPort} -o StrictHostKeyChecking=no "${tmpJson}" ${remoteHost}:/var/www/hagah/scripts/.last-batch-expositions.json`,
        { stdio: 'inherit' }
      );
      execSync(
        `ssh -i "${keyPath}" -p ${sshPort} -o StrictHostKeyChecking=no ${remoteHost} "cd /var/www/hagah && node -e 'const fs=require(\\"fs\\"),Db=require(\\"better-sqlite3\\");const db=new Db(\\"illumina.db\\");const data=JSON.parse(fs.readFileSync(\\"scripts/.last-batch-expositions.json\\",\\"utf8\\"));const st=db.prepare(\\"INSERT INTO book_expositions (book,chapter,section_order,section_title,verse_range,biblical_text,exposition,life_application) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(book,chapter,section_order) DO UPDATE SET section_title=excluded.section_title,verse_range=excluded.verse_range,biblical_text=excluded.biblical_text,exposition=excluded.exposition,life_application=excluded.life_application\\");db.transaction(()=>{for(const item of data){for(const s of item.sections){st.run(item.book,item.chapter,s.section_order,s.section_title,s.verse_range,s.biblical_text,s.exposition,s.life_application);}}})();console.log(\\"VPS sincronizada!\\");' && pm2 restart hagah"`,
        { stdio: 'inherit' }
      );
      fs.unlinkSync(tmpJson);
    } catch (err) {
      console.error('❌ Erro ao sincronizar com a VPS:', err);
    }
  } else {
    console.log(
      '\n💡 Dica: passe --sync-vps para replicar automaticamente os capítulos gerados no banco da VPS e reiniciar o PM2.'
    );
  }
}

main().catch((err) => {
  console.error('❌ Erro fatal no gerador em lote:', err);
  process.exit(1);
});
