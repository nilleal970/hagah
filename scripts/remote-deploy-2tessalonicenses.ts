import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');
const localFilePath = path.resolve('scripts/seed-expositions-2tessalonicenses.ts');
const remoteFilePath = '/var/www/hagah/scripts/seed-expositions-2tessalonicenses.ts';

conn.on('ready', () => {
  console.log('Conectado à VPS.');
  conn.sftp((err, sftp) => {
    if (err) throw err;
    console.log('Transferindo seed via SFTP...');
    sftp.fastPut(localFilePath, remoteFilePath, (err) => {
      if (err) throw err;
      console.log('Upload concluído.');
      const cmd = `cd /var/www/hagah && DATABASE_PATH=/var/www/hagah/illumina.db npx tsx scripts/seed-expositions-2tessalonicenses.ts && pm2 restart hagah && sleep 2 && curl -s http://127.0.0.1:3105/api/expositions/chapters/2%20Tessalonicenses`;
      conn.exec(cmd, (err, stream) => {
        if (err) throw err;
        stream.on('close', (code) => {
          console.log(`\nConcluído com código: ${code}`);
          conn.end();
        }).on('data', (d) => process.stdout.write(d.toString()))
          .stderr.on('data', (d) => process.stderr.write(d.toString()));
      });
    });
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath)
});
