import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');

conn.on('ready', () => {
  const cmd = `cd /var/www/hagah && node -e "
    const Database = require('./node_modules/better-sqlite3');
    const db = new Database('./illumina.db');
    const totalBooks = db.prepare('SELECT COUNT(DISTINCT book) as count FROM book_expositions').get();
    const totalChapters = db.prepare('SELECT COUNT(DISTINCT book || \\'-\\' || chapter) as count FROM book_expositions').get();
    const totalSections = db.prepare('SELECT COUNT(*) as count FROM book_expositions').get();
    console.log('Total de Livros Distintos:', totalBooks.count);
    console.log('Total de Capítulos Distintos:', totalChapters.count);
    console.log('Total de Seções Expositivas:', totalSections.count);
  "`;
  conn.exec(cmd, (err, stream) => {
    if (err) throw err;
    console.log('=== AUDITORIA CANÔNICA ILLUMINA ===');
    stream.on('close', () => conn.end())
          .on('data', d => process.stdout.write(d.toString()))
          .stderr.on('data', d => process.stderr.write(d.toString()));
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath)
});
