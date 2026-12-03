import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');
const targetFile = '/var/www/hagah/server/index.ts';

const devotionalRouteCode = `
// GET /api/devotional/today & /api/expositions/today: Devocional diário determinístico por data local (America/Sao_Paulo)
const handleDevotionalToday = (_req: any, res: any) => {
  try {
    const dateStr = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = (hash * 31 + dateStr.charCodeAt(i) * (i + 1)) >>> 0;
    }

    const countRow = db
      .prepare('SELECT COUNT(*) as total FROM book_expositions')
      .get() as { total: number } | undefined;

    const total = countRow?.total ?? 0;
    if (total === 0) {
      return res.status(404).json({ error: 'Nenhuma exposição encontrada.' });
    }

    const offset = hash % total;
    const exposition = db
      .prepare(\`
        SELECT id, book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
        FROM book_expositions
        ORDER BY id ASC
        LIMIT 1 OFFSET ?
      \`)
      .get(offset) as Record<string, any> | undefined;

    if (!exposition) {
      return res.status(404).json({ error: 'Exposição não encontrada.' });
    }

    return res.json({
      date: dateStr,
      ...exposition,
    });
  } catch (error: any) {
    console.error('Erro ao buscar devocional diário:', error);
    return res.status(500).json({ error: 'Erro interno ao buscar devocional diário.' });
  }
};
app.get('/api/devotional/today', handleDevotionalToday);
app.get('/api/expositions/today', handleDevotionalToday);

`;

conn.on('ready', () => {
  console.log('SSH conectado. Lendo /var/www/hagah/server/index.ts...');
  conn.sftp((err, sftp) => {
    if (err) throw err;

    sftp.readFile(targetFile, 'utf-8', (err, content) => {
      if (err) throw err;

      if (!content.includes("'/api/devotional/today'")) {
        const marker = "app.get('/api/expositions/books'";
        const targetIndex = content.indexOf(marker);

        if (targetIndex === -1) {
          throw new Error(`Marcador "${marker}" não localizado no server/index.ts`);
        }

        const updatedContent = content.slice(0, targetIndex) + devotionalRouteCode + content.slice(targetIndex);

        console.log('Atualizando /var/www/hagah/server/index.ts na VPS...');
        sftp.writeFile(targetFile, updatedContent, 'utf-8', (err) => {
          if (err) throw err;
          console.log('Arquivo modificado com sucesso. Compilando e reiniciando...');
          buildAndRestart();
        });
      } else {
        console.log('Rota /api/devotional/today já cadastrada no server/index.ts. Executando build e reinício...');
        buildAndRestart();
      }
    });

    function buildAndRestart() {
      const buildCmd = 'cd /var/www/hagah && npm run build:server && pm2 restart hagah && sleep 2 && curl -s http://127.0.0.1:3105/api/devotional/today';
      conn.exec(buildCmd, (err, stream) => {
        if (err) throw err;
        stream.on('close', (code: number) => {
          console.log(`\nDeploy e teste finalizados com código: ${code}`);
          conn.end();
        }).on('data', (d: Buffer) => {
          process.stdout.write(d.toString());
        }).stderr.on('data', (d: Buffer) => {
          process.stderr.write(d.toString());
        });
      });
    }
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath),
});
