import { Database } from "jsr:@db/sqlite";

export const db = new Database("user.db");

export const initDb = () => {
	db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      telegramId INTEGER UNIQUE NOT NULL,
      name TEXT,
      phone TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
	console.log("Database initialized");
};
