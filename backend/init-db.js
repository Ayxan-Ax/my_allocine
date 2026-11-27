import fs from 'node:fs';
import db, { DB_DIR } from './db.js';

for (const file of ['schema.sql', 'seed.sql']) {
  db.exec(fs.readFileSync(DB_DIR + file, 'utf8'));
}

console.log('Database ready');