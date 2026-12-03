import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');

conn.on('ready', () => {
  conn.exec("curl -s http://127.0.0.1:3105/api/expositions/chapters/2%20Cor%C3%ADntios", (err, stream) => {
    if (err) throw err;
    stream.on('close', () => conn.end())
      .on('data', (d) => console.log('\nCapítulos Ativos:', d.toString()));
  });
}).connect({
  host: '143.95.209.96',
  port: 22022,
  username: 'root',
  privateKey: fs.readFileSync(privateKeyPath)
});
