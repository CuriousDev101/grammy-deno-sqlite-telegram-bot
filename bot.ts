import { Bot } from "https://deno.land/x/grammy@v1.39.2/mod.ts";
import "jsr:@std/dotenv/load";
import { createUser, getAllUsers } from "./controllers/user.controller.ts";
import { initDb } from "./config/db.ts";

export const bot = new Bot(Deno.env.get("BOT_TOKEN") || "");

initDb();

bot.command("start", (ctx) => ctx.reply("Hello! 👋"));
bot.command("ping", (ctx) => ctx.reply(`Pong! ${new Date()} ${Date.now()}`));
bot.command("db", (ctx) => {
	const from = ctx.message?.from!;
	const fakeId = Math.floor(Math.random() * 100000);
	const first_name = from.first_name;
	const telegramId = from.id;
	const info = createUser(fakeId, first_name, telegramId.toString());
	const msg = `${info?.name}, ${info?.telegramId}, ${info?.phone}`;
	ctx.reply(msg);
});

bot.command("users", (ctx) => {
	let msg = "";
	const users = getAllUsers()!;
	for (const user of users) {
		msg += `- ${user.name}, ${user.telegramId}, ${user.phone} \n`;
	}
	ctx.reply(msg);
});
