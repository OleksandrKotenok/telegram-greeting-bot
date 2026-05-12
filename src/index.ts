import "dotenv/config";
import { Bot, Keyboard } from "grammy";

const token = process.env.BOT_TOKEN;
if (!token) {
  throw new Error("BOT_TOKEN is not set. Copy .env.example to .env and add your token.");
}

const bot = new Bot(token);

const startKeyboard = new Keyboard().text("Start").resized();

bot.command("start", async (ctx) => {
  await ctx.reply("Press the button below to get a greeting:", {
    reply_markup: startKeyboard,
  });
});

bot.hears("Start", async (ctx) => {
  const username = ctx.from?.username
    ? `@${ctx.from.username}`
    : ctx.from?.first_name ?? "friend";

  await ctx.reply(`Hello, ${username}!`);
});

bot.start();
console.log("Bot started ✅");
