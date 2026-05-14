# 🤖 Telegram Greeting Bot

A lightweight Telegram bot built with **grammY** and **TypeScript** that greets users by name using a reply keyboard. Built as a clean, portfolio-ready starter project.

**Try it live:** [@Al_greeting_bot](https://t.me/Al_greeting_bot)

## 📸 Demo

![Bot demo](./assets/demo.png)

---

## ✨ Features

- Responds to the `/start` command with a reply keyboard
- Greets the user by their Telegram username (`@handle`) or first name
- Falls back gracefully to "friend" if no name is available
- Hot-reload development with `tsx watch`
- Strict TypeScript — no `any`, no shortcuts


---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| [Node.js](https://nodejs.org/) v18+ | Runtime |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [grammY](https://grammy.dev/) | Telegram Bot framework |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable loading |
| [tsx](https://github.com/privatenumber/tsx) | TypeScript execution & hot reload |

---

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/telegram-greeting-bot.git
cd telegram-greeting-bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and paste your bot token:

```
BOT_TOKEN=your_telegram_bot_token_here
```

> Get a token by messaging [@BotFather](https://t.me/BotFather) on Telegram and following the `/newbot` flow.

---

## 📖 Usage

1. Start the bot in development mode (hot reload):
   ```bash
   npm run dev
   ```

2. Open Telegram and find your bot by its username.
3. Send `/start` — a **Start** button appears.
4. Tap **Start** — the bot replies: `Hello, @username!`

---

## 📁 Project Structure

```
telegram-greeting-bot/
├── src/
│   └── index.ts        # Bot logic
├── .env.example        # Environment variable template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev (hot reload) | `npm run dev` | Runs bot with file watching via tsx |
| Start | `npm start` | Runs bot once without watching |

---

## 🗺 Roadmap

Future enhancements planned for this project:

- [ ] Finite State Machine (FSM) for multi-step conversations
- [ ] PostgreSQL / SQLite user storage
- [ ] Inline keyboards and callback query handling
- [ ] Docker & docker-compose setup
- [ ] Unit and integration tests
- [ ] Deployment guide (Railway, Fly.io, VPS)
- [ ] Webhook mode for production

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Telegram: [@your-handle](https://t.me/your-handle)
