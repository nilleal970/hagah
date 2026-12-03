$ErrorActionPreference = 'Stop'
$key = Join-Path $env:USERPROFILE '.ssh\970tech_achados'

Write-Host "=== 1. Enviar script via SCP ==="
scp -P 22022 -i $key -o BatchMode=yes -o StrictHostKeyChecking=accept-new scripts/seed-expositions-2corintios-1-7.ts root@143.95.209.96:/var/www/hagah/scripts/

Write-Host "=== 2. Executar Seed e Reiniciar PM2 ==="
$remoteCmd = 'cd /var/www/hagah && DATABASE_PATH=/var/www/hagah/illumina.db npx tsx scripts/seed-expositions-2corintios-1-7.ts && pm2 restart hagah'
ssh -p 22022 -i $key -o BatchMode=yes -o StrictHostKeyChecking=accept-new root@143.95.209.96 $remoteCmd

Write-Host "=== 3. Validar no SQLite ==="
$sqlQuery = 'sqlite3 /var/www/hagah/illumina.db "SELECT chapter, section_title FROM book_expositions WHERE LOWER(book) = ''2 coríntios'' ORDER BY chapter;"'
ssh -p 22022 -i $key -o BatchMode=yes -o StrictHostKeyChecking=accept-new root@143.95.209.96 $sqlQuery

Write-Host "=== 4. Validar Endpoint HTTP ==="
$curlCmd = 'curl -s http://127.0.0.1:3105/api/expositions/chapters/2%20Cor%C3%ADntios'
ssh -p 22022 -i $key -o BatchMode=yes -o StrictHostKeyChecking=accept-new root@143.95.209.96 $curlCmd
