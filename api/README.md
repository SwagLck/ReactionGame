# ReactionGame API

Go backend for the reaction game: saves finished games and serves a leaderboard.

## Requirements

- Go 1.27 or newer
- Docker (Docker Desktop on macOS / Windows)

## Run

```bash
cp .env.example .env
docker compose up -d
set -a; source .env; set +a      # macOS / Linux
go run .
```

On Windows (PowerShell) set the variables instead of the `source` line:

```powershell
$env:DATABASE_URL="postgres://reaction:reaction@localhost:5432/reactiongame"
```

The migrations run on startup, so an empty database gets its table automatically.

API docs: http://localhost:3000/swagger/index.html
(regenerate after changing handler comments: `swag init --parseInternal`)

## Environment variables

| Variable | Required | Default | Meaning |
|---|---|---|---|
| `DATABASE_URL` | yes | – | PostgreSQL connection string |
| `PORT` | no | `3000` | HTTP port |

## Endpoints

- `POST /v1/scores`: save a finished game. Headers: `X-User-Name` (1-20 letters a-z), `Content-Type: application/json`. Body: `{ "average": 506, "best": 455, "worst": 601, "mistakes": 2 }`. Returns `201` with the saved score.
- `GET /v1/scores?top=10&user=tom`: leaderboard, fastest average first. Both parameters are optional. Returns `{ "scores": [...] }`.

A ready-made Postman collection is in `postman/`.

## Reset the database

```bash
docker compose down      # removes the container and the data
docker compose up -d
```