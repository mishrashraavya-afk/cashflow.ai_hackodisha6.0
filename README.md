# CashFlow AI

    python backend/server.py                 # http://127.0.0.1:8080
    python backend/server.py --host 0.0.0.0  # also reachable from a phone on your network

Python 3.9+, no dependencies for local use. Open `/main frontend/index.html` (or `/landingpage/index.html`) through that server.

- Accounts and each user's workspace (profile, transactions, simulation events, language/theme) are stored in `backend/data/cashflow.db` (SQLite, git-ignored), or in Postgres when `DATABASE_URL` is set.
- "Explore Demo" is a guest session and stores nothing.
- The AI assistant uses [Featherless AI](https://featherless.ai) through the server's `/api/ai/*` proxy, so the API key never reaches the browser. Set `FEATHERLESS_API_KEY` (required) and optionally `FEATHERLESS_MODEL` (default `Qwen/Qwen2.5-7B-Instruct`) before starting the server.
- Unsaved changes are kept in the browser and retried. Edits from two devices are merged record by record.
- At sign-up each user gets a one-time recovery code for password reset (no email service needed). Password change and account deletion are under Settings.
- Sign-in, sign-up and AI calls are rate limited (`AI_DAILY_PER_USER`, `AI_DAILY_TOTAL`).

## Easy screen
For people who read little. Farmers land on it after sign-in; others open it from the dashboard toolbar. "More" returns to the full dashboard.

- **Money came in / went out:** speak, type, or photograph a bill. Nothing is saved until the user presses Yes.
- **Can I buy this?** Runs the cash-flow simulation and answers with a green, yellow or red face.
- **Crop season:** the next six months at a glance, with expected harvest money.
- English, Hindi and Odia. Voice input and read-aloud use the browser's speech engines, so support depends on the device (Chrome on Android is the one to try first).

## Featherless AI
| Feature | Endpoint | Model (override with) |
|---|---|---|
| Chat assistant | `/api/ai/chat` | `FEATHERLESS_MODEL` |
| Spoken or typed entry to transaction | `/api/ai/entry` | `FEATHERLESS_MODEL` |
| Bill photo to transaction | `/api/ai/receipt` | `FEATHERLESS_VISION_MODEL` (default `Qwen/Qwen2.5-VL-7B-Instruct`) |
| Plain-language purchase explanation | `/api/ai/explain` | `FEATHERLESS_MODEL` |

The key can go in `backend/.env` (see `backend/.env.example`). AI features need a signed-in account. Without AI, typed or spoken amounts are still read on the device, and the purchase answer is calculated in code.

## Deploy on Render
1. Push this folder to a GitHub repository (`backend/.env` is git-ignored; keep it that way).
2. In Render choose **New → Blueprint** and pick the repository. `render.yaml` creates the web service and a Postgres database.
3. Enter `FEATHERLESS_API_KEY` and `CONTACT_EMAIL` when asked.

The free plan is for demos: the service sleeps when idle and free Postgres databases expire. Move both to paid plans before real users rely on it.

## Backups
`python backend/backup.py` writes every account and record to `backups/`. `--restore FILE` loads it into an empty database. For the Render database, allow your IP address in the database's access control, then run it with `DATABASE_URL` set to the external connection string.

## Code map
Built with [Graphify](https://graphify.com): open `graphify-out/graph.html`, or read `graphify-out/GRAPH_REPORT.md`.
