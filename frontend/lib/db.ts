import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';

let cachedDb: Database | null = null;

export async function connectToDatabase() {
  if (cachedDb) {
    return cachedDb;
  }

  const dbPath = path.join(process.cwd(), 'sales_predictor.db');
  
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  cachedDb = db;
  return db;
}
