import db from './db.js';
 
console.table(db.prepare(process.argv[2]).all());