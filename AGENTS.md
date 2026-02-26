# AGENTS.md

## Cursor Cloud specific instructions

This is a greenfield repository called **Pixel** ("Cursor for Minecraft"). As of initial setup, the repo contains only a `README.md` — no source code, dependencies, build system, or services exist yet.

### Current state

- **No package manager lockfile** — no `package.json`, `requirements.txt`, or similar.
- **No services to run** — no frontend, backend, database, or Docker configuration.
- **No tests or lint** — no test framework or linter configured.
- **Node.js v22.22.0** is available via nvm; switch to the latest available version (`nvm use node`) if a newer one is installed when code is added.

### When code is added

Once the first dependency manifest (e.g. `package.json`) is committed, the update script and these instructions should be revised to cover dependency installation, linting, testing, and service startup.
