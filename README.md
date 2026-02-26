# Pixel: Cursor for Minecraft

AI-powered Minecraft server assistant. Chat with an AI to build structures, manage ranks, create commands, set up minigames, and configure plugins — all through natural language.

## Features

- **Build Structures** — Tell the AI to build castles, arenas, towers, and more using Minecraft commands
- **Rank Management** — Create and configure LuckPerms ranks with prefixes, permissions, and inheritance
- **Custom Commands** — Set up custom commands with cooldowns and permission requirements
- **Minigames** — Design and configure minigame areas like coliseums and parkour courses
- **Plugin Configuration** — Set up LuckPerms, crates, WorldGuard regions, and more
- **Server Info** — Query online players, loaded plugins, and server status

## Tech Stack

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **UI**: Tailwind CSS + shadcn/ui (New York style, dark theme)
- **AI**: OpenRouter API (via Vercel AI SDK)
- **Minecraft**: RCON protocol for server command execution

## Getting Started

### Prerequisites

- Node.js 22+ (or latest via `nvm install node`)
- pnpm
- An [OpenRouter API key](https://openrouter.ai/keys)
- A Minecraft Java Edition server with RCON enabled

### Setup

```bash
pnpm install
cp .env.example .env.local
# Edit .env.local with your OpenRouter API key and RCON settings
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | (required) |
| `MINECRAFT_RCON_HOST` | Minecraft server RCON host | `localhost` |
| `MINECRAFT_RCON_PORT` | Minecraft server RCON port | `25575` |
| `MINECRAFT_RCON_PASSWORD` | Minecraft server RCON password | (empty) |

RCON settings can also be configured via the UI sidebar.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm lint` | Run ESLint |
| `pnpm start` | Start production server |
