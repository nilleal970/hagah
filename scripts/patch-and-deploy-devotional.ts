import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');
const remoteFilePath = '/var/www/hagah/server.ts';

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

conn.on('ready', () => {
  console.log('Conexão SSH estabelecida.');
  conn.sftp((err, sftp) => {
    if (err) throw err;
    console.log('Lendo /var/www/hagah/server.ts diretamente da VPS...');
    
    sftp.readFile(remoteFilePath, 'utf-8', (err, content) => {
      if (err) throw err;
      
      let newContent = content;
      if (!newContent.includes("'/api/devotional/today'")) {
        const targetIndex = newContent.indexOf("app.get('/api/expositions");
        if (targetIndex !== -1) {
          newContent = newContent.slice(0, targetIndex) + routeBlock + '\n' + newContent.slice(targetIndex);
        } else {
          const doubleQuoteIndex = newContent.indexOf('app.get("/api/expositions');
          if (doubleQuoteIndex !== -1) {
            newContent = newContent.slice(0, doubleQuoteIndex) + routeBlock + '\n' + newContent.slice(doubleQuoteIndex);
          } else {
            console.warn('Ponto de inserção padrão não encontrado; anexando antes do app.listen.');
            const listenIndex = newContent.indexOf('app.listen');
            newContent = newContent.slice(0, listenIndex) + routeBlock + '\n' + newContent.slice(listenIndex);
          }
        }
        
        console.log('Gravando alterações no server.ts remoto...');
        sftp.writeFile(remoteFilePath, newContent, 'utf-8', (err) => {
          if (err) throw err;
          console.log('server.ts atualizado com sucesso na VPS.');
          restartAndTest();
        });
      } else {
        console.log('Rota /api/devotional/today já está presente no server.ts da VPS.');
        restartAndTest();
      }
    });

    function restartAndTest() {
      const cmd = 'pm2 restart hagah && sleep 2 && curl -s http://127.0.0.1:3105/api/devotional/today';
      conn.exec(cmd, (err, stream) => {
        if (err) throw err;
        stream.on('close', (code: number) => {
          console.log(`\nFinalizado com código: ${code}`);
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
