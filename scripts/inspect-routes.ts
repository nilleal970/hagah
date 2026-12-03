import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');

conn.on('ready', () => {
  const cmd = `grep -n "/api/expositions" /var/www/hagah/server/index.ts`;
  conn.exec(cmd, (err, stream) => {
    if (err) throw err;
    console.log('--- OCORRÊNCIAS DE /api/expositions NO server/index.ts ---');
    stream.on('close', () => conn.end())
          .on('data', d => process.stdout.write(d.toString()))
          .stderr.on('data', d => process.stderr.write(d.toString()));
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath),
});
