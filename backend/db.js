import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

export const DB_DIR = fileURLToPath(new URL('../database/', import.meta.url)); 

const db = new Database(DB_DIR + 'allocine.db');
db.pragma('foreign_keys = ON');

export default db;