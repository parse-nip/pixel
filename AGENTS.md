# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Pixel is a Next.js 16 web app that serves as an AI-powered Minecraft server assistant. It connects to Minecraft servers via RCON and uses OpenRouter for AI chat with tool calling.

### Services

| Service | How to run | Notes |
|---|---|---|
| Next.js dev server | `pnpm dev` | Runs on port 3000 by default |

No database or Docker required. The app is self-contained — RCON connects to an external Minecraft server, and AI requests go to OpenRouter.

### Key commands

- **Dev**: `pnpm dev`
- **Build**: `pnpm build`
- **Lint**: `pnpm lint` (runs `eslint src/`)
- **Type check**: Included in `pnpm build`

### Non-obvious caveats

- `next lint` was removed in Next.js 16. The lint script uses `eslint src/` directly.
- ESLint 9 is required (not 10) due to compatibility issues with `eslint-config-next` and `@eslint/eslintrc` FlatCompat.
- The AI SDK v6 (`ai@^6`) uses `inputSchema` instead of `parameters` in tool definitions, and `toUIMessageStreamResponse()` instead of the old `toDataStreamResponse()`.
- `useChat` from `@ai-sdk/react` v3 returns `sendMessage` (not `handleSubmit`) and `status` (not `isLoading`). Input state must be managed manually.
- shadcn components that import `lucide-react` must be patched with inline SVGs per project rules (no lucide-react).
- The `OPENROUTER_API_KEY` env var is required for the chat API to work. Without it, sending messages returns a 500 error (shown as a red banner in the UI).
- Zod v3 (`zod@^3.25`) is required for type compatibility with AI SDK tool schemas. Zod v4 causes TypeScript errors.
- Node.js v22+ is required (v25 works fine). Use `nvm install node` to get the latest.
