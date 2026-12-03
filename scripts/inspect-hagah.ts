import { Client } from 'ssh2';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const conn = new Client();
const privateKeyPath = path.join(os.homedir(), '.ssh', '970tech_achados');

conn.on('ready', () => {
  const cmd = `pm2 jlist | node -e "
    const fs = require('fs');
    const input = fs.readFileSync(0, 'utf-8');
    const list = JSON.parse(input);
    const hagah = list.find(p => p.name === 'hagah');
    if (hagah) {
      console.log('--- PM2 CONFIG HAGAH ---');
      console.log('Script path:', hagah.pm2_env.pm_exec_path);
      console.log('Working dir:', hagah.pm2_env.pm_cwd);
      console.log('Exec mode:', hagah.pm2_env.exec_mode);
      console.log('Args:', hagah.pm2_env.args);
    } else {
      console.log('App hagah não encontrado no PM2');
    }
  " && ls -la /var/www/hagah`;
  
  conn.exec(cmd, (err, stream) => {
    if (err) throw err;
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
