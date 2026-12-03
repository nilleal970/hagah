import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

console.log('=== COUNT OSEIAS ===');
const rowsOseias = db.prepare("SELECT book, count(*) as count FROM book_expositions WHERE book LIKE '%seias%' GROUP BY book").all();
console.log(JSON.stringify(rowsOseias, null, 2));

console.log('=== DISTINCT BOOKS ===');
const distinctBooks = db.prepare("SELECT DISTINCT book FROM book_expositions").all();
console.log(JSON.stringify(distinctBooks.map((r: any) => r.book), null, 2));
