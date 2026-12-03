import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');

conn.on('ready', () => {
  const cmd = [
    'cd /var/www/hagah',
    'echo "=== VALIDAÇÃO 2 CORÍNTIOS (better-sqlite3) ==="',
    `node -e "const Database = require('better-sqlite3'); const db = new Database('/var/www/hagah/illumina.db'); const rows = db.prepare(\\"SELECT chapter, section_title FROM book_expositions WHERE LOWER(book) = '2 coríntios' ORDER BY chapter\\").all(); console.table(rows);"`,
    'echo "=== VALIDAÇÃO /api/devotional/today ==="',
    'curl -s http://127.0.0.1:3105/api/devotional/today',
  ].join(' && ');

  conn.exec(cmd, (execErr, stream) => {
    if (execErr) throw execErr;
    stream
      .on('close', (code: number) => {
        console.log(`\nValidação finalizada com código: ${code}`);
        conn.end();
      })
      .on('data', (data: Buffer) => {
        process.stdout.write(data.toString());
      })
      .stderr.on('data', (data: Buffer) => {
        process.stderr.write(data.toString());
      });
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath),
});
