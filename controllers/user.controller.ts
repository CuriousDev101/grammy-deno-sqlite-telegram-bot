import { db } from "../config/db.ts";
import { User } from "../models/types.ts";

export default db;
export const createUser = (telegramId: number, name: string, phone: string) => {
	const stmt = db.prepare(
		"INSERT INTO users (telegramId, name, phone) VALUES (?,?,?)",
	);

	stmt.run(telegramId, name, phone);
	const id = db.lastInsertRowId;

	return getUserById(id);
};

export const getUserById = (id: number): User | undefined => {
	const stmt = db.prepare("SELECT * FROM users WHERE id = ?");
	return stmt.get(id) as User | undefined;
};

export const getAllUsers = (): User[] | undefined => {
	const stmt = db.prepare("SELECT * FROM users ");
	return stmt.all() as User[] | undefined;
};
