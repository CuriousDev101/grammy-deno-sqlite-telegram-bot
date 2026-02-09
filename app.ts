import { initDb } from "./config/db.ts";
import { createUser } from "./controllers/user.controller.ts";

initDb();

console.log(createUser(158093809, "Peter Parker", "+25193434434"));
