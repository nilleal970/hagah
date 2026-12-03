import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const serverFile = path.resolve('server.ts');
let content = fs.readFileSync(serverFile, 'utf-8');

const routeBlock = `
// Endpoint de Devocional Diário (determinístico por data no fuso America/Sao_Paulo)
const handleDevotionalToday = (req: any, res: any) => {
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

if (!content.includes("'/api/devotional/today'")) {
  const targetIndex = content.indexOf("app.get('/api/expositions");
  if (targetIndex !== -1) {
    content = content.slice(0, targetIndex) + routeBlock + '\n' + content.slice(targetIndex);
  } else {
    const doubleQuoteIndex = content.indexOf('app.get("/api/expositions');
    if (doubleQuoteIndex !== -1) {
      content = content.slice(0, doubleQuoteIndex) + routeBlock + '\n' + content.slice(doubleQuoteIndex);
    } else {
      throw new Error('Ponto de inserção /api/expositions não encontrado no server.ts');
    }
  }
  fs.writeFileSync(serverFile, content, 'utf-8');
  console.log('Rotas /api/devotional/today e /api/expositions/today adicionadas ao server.ts local.');
} else {
  console.log('Rota /api/devotional/today já está presente no server.ts local.');
}

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');
const remoteFilePath = '/var/www/hagah/server.ts';

conn.on('ready', () => {
  console.log('Conexão SSH estabelecida com sucesso.');
  conn.sftp((err, sftp) => {
    if (err) throw err;
    console.log('Enviando server.ts via SFTP para /var/www/hagah/server.ts...');
    sftp.fastPut(serverFile, remoteFilePath, (err) => {
      if (err) throw err;
      console.log('Arquivo server.ts enviado com sucesso.');
      const cmd = 'pm2 restart hagah && sleep 2 && curl -s http://127.0.0.1:3105/api/devotional/today';
      conn.exec(cmd, (err, stream) => {
        if (err) throw err;
        stream.on('close', (code: number) => {
          console.log(`\nComando finalizado com código: ${code}`);
          conn.end();
        }).on('data', (data: Buffer) => {
          process.stdout.write(data.toString());
        }).stderr.on('data', (data: Buffer) => {
          process.stderr.write(data.toString());
        });
      });
    });
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath),
});
