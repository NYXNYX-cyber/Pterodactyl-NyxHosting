# NYX Hosting Panel

A modern client-area panel for Pterodactyl with Modrinth plugin/mod/modpack store, built with Next.js 16.

## Prerequisites

- A running [Pterodactyl](https://pterodactyl.io) panel
- Docker & Docker Compose installed on your VPS
- A Pterodactyl **Application API key** and **Client API key** from Admin > Application API

## Quick Install

```bash
# 1. Clone the repo
git clone https://github.com/NYXNYX-cyber/Pterodactyl-NyxHosting.git
cd Pterodactyl-NyxHosting

# 2. Create .env file from example
cp .env.example .env

# 3. Edit .env with your credentials
nano .env

# 4. Start the panel
docker compose up -d
```

Your panel will be available at `http://your-vps-ip:3001`.

## Configuration

Edit `.env` to set:

| Variable | Description | Example |
|----------|-------------|---------|
| `PTERO_PANEL_URL` | Your Pterodactyl panel URL | `http://10.10.1.21` |
| `PTERO_APPLICATION_KEY` | Application API key from Pterodactyl | `ptla_xxxxx` |
| `PTERO_CLIENT_KEY` | Client API key from Pterodactyl | `ptlc_xxxxx` |
| `SESSION_SECRET` | Random 32+ char string for session encryption | - |
| `KEY_ENCRYPTION_SECRET` | Random 32+ char string for key encryption | - |
| `DB_PASSWORD` | PostgreSQL password for the panel database | - |
| `APP_URL` | Public URL of this panel | `http://your-vps-ip:3001` |
| `PORT` | Host port to bind | `3001` |

## Default Admin Login

After first startup, a default admin user is created:
- **Email:** `admin@raehost.id`
- **Password:** `RaehostAdmin123!`

**Change this immediately** via the database or by setting `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars before first run.

## Docker Compose

The stack consists of three services:

- **db** — PostgreSQL 16 (data persisted in a volume)
- **app** — Next.js 16 panel (auto-migrates & seeds on startup)
- **nginx** — Reverse proxy (port 3001 → app :3000)

### Commands

```bash
docker compose logs -f app    # View panel logs
docker compose restart app    # Restart the panel
docker compose down           # Stop everything
```

## Features

- Email/password login (no Pterodactyl API key needed for users)
- Server console with WebSocket terminal
- Power actions (start, stop, restart, kill)
- File manager (browse, edit, upload, rename, delete)
- Modrinth plugin/mod/modpack/resourcepack store
- Egg changer
- Backup & schedule management
- Database management
- Network & startup configuration
- Subuser management
- Dark theme UI

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

The dev server runs on `http://localhost:3000`.

## Tech Stack

- **Frontend:** Next.js 16, React, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** iron-session (encrypted cookies)
- **Content:** Modrinth API
