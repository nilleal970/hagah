import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');
const targetFile = '/var/www/hagah/server/index.ts';

const updatedDailyHandler = `// GET /api/devotional/daily: Retorna microdevocional sequencial do dia baseado em book_expositions
app.get('/api/devotional/daily', (_req, res) => {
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

    const todayDate = new Date().toLocaleDateString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    const book = exposition.book;
    const chapter = exposition.chapter;
    const verseRange = exposition.verse_range;
    const refStr = verseRange ? \`\${book} \${chapter}:\${verseRange}\` : \`\${book} \${chapter}\`;

    const devotional = {
      title: exposition.section_title || \`Meditação em \${refStr}\`,
      date: todayDate,
      book,
      chapter,
      verse: verseRange,
      steps: [
        {
          id: 'scripture',
          type: 'verse',
          badge: 'Palavra Viva',
          reference: refStr,
          content: exposition.biblical_text,
          prompt: 'Respire fundo e leia em voz alta meditando em cada termo.',
        },
        {
          id: 'context',
          type: 'historical',
          badge: 'Origem & Contexto',
          reference: 'O Cenário Bíblico',
          content: exposition.section_title,
          prompt: 'Entender o tema central ilumina a intenção original do autor inspirado.',
        },
        {
          id: 'exegesis',
          type: 'meaning',
          badge: 'Significado Profundo',
          reference: 'Exegese do Texto',
          content: exposition.exposition,
          prompt: 'A riqueza da exposição bíblica revela os propósitos divinos para nossa edificação.',
        },
        {
          id: 'reflection',
          type: 'application',
          badge: 'Reflexão & Prática',
          reference: 'Aplicação Pessoal',
          content: exposition.life_application,
          prompt: 'Como esta instrução divina confronta suas atitudes práticas no dia de hoje?',
        },
        {
          id: 'prayer',
          type: 'prayer',
          badge: 'Oração & Aliança',
          reference: 'Resposta a Deus',
          content: \`Senhor, grava em meu coração a verdade de \${refStr}. Que a Tua Palavra transforme meus pensamentos e dirija os meus passos em fidelidade hoje. Amém.\`,
          prompt: 'Faça deste momento sua oração sincera ao Senhor.',
        },
      ],
    };

    return res.json(devotional);
  } catch (error) {
    console.error('Erro ao buscar devocional diário:', error);
    return res.status(500).json({ error: 'Erro interno ao buscar devocional diário.' });
  }
});`;

conn.on('ready', () => {
  console.log('SSH conectado. Lendo /var/www/hagah/server/index.ts...');
  conn.sftp((err, sftp) => {
    if (err) throw err;

    sftp.readFile(targetFile, 'utf-8', (err, content) => {
      if (err) throw err;

      // Substitui o bloco da rota /api/devotional/daily
      const startIndex = content.indexOf("// GET /api/devotional/daily: Retorna microdevocional sequencial do dia");
      if (startIndex === -1) {
        throw new Error('Início da rota /api/devotional/daily não encontrado no server/index.ts');
      }

      // Procura onde fecha o bloco da rota antiga (antes da próxima rota ou comentário)
      const nextRouteIndex = content.indexOf('\n//', startIndex + 50);
      const endIndex = nextRouteIndex !== -1 ? nextRouteIndex : content.indexOf('app.get(', startIndex + 50);

      const updatedContent = content.slice(0, startIndex) + updatedDailyHandler + '\n\n' + content.slice(endIndex);

      console.log('Atualizando /var/www/hagah/server/index.ts na VPS...');
      sftp.writeFile(targetFile, updatedContent, 'utf-8', (err) => {
        if (err) throw err;
        console.log('Arquivo atualizado! Compilando backend e reiniciando PM2...');
        const cmd = 'cd /var/www/hagah && npm run build:server && pm2 restart hagah && sleep 2 && curl -s http://127.0.0.1:3105/api/devotional/daily';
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
      });
    });
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath),
});
