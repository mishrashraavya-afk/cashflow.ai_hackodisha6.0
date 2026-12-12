# CashFlow AI

**Plan today. Prepare for tomorrow.** A cash-flow planner for farmers, shop owners, larger businesses and households, in English, Hindi and Odia.

Built for HackOdisha 6.0.

**Live site:** https://cashflow-ai-hackodisha6-0.vercel.app. Choose **Explore Demo** to try everything without signing up.

- [In plain words](#in-plain-words): what it does, no technical knowledge needed
- [For developers](#for-developers): architecture, API, security, deployment
- [Sponsor technology](#sponsor-technology)

---

## In plain words

### The problem
Many people earn money unevenly. A farmer is paid after harvest but spends on seed and fertiliser months earlier. A shop owner may make a profit over the year and still run out of cash in one bad week. A bank balance shows today. It does not show what is coming.

### What CashFlow AI does
You tell it how much money you have, what usually comes in and what usually goes out. It then looks ahead and answers questions such as:

- **Will I run short, and when?**
- **Can I buy this now?** The answer is a green, yellow or red face.
- **What happens if a payment comes late, or I add a big expense?**

### Who it is for
| You are a | What changes for you |
|---|---|
| Farmer | Opens on a large-button screen with a crop-season view |
| Small business owner | Categories and forecast periods suited to a shop |
| Large business owner | Categories and forecast periods suited to a company |
| Individual | Household money |

### What you can do
- **Record money in and out** by speaking, typing or photographing a bill. On the large-button screen, nothing is saved until you press Yes.
- **See your dashboard:** balance, income, spending and charts.
- **Try "what if" plans** over 30, 60, 90 or 180 days.
- **Check your risk:** a score with the reasons behind it.
- **Ask the assistant** about your own numbers.
- **Listen** instead of reading. Hindi and English voice is provided by gnani.ai; Odia uses your phone's own voice, where it has one.
- **Download** reports and a copy of your records.
- **Use it in three languages:** English, Hindi and Odia.
- **Smooth animations**, switched off if your device asks for reduced motion.

### Demo or account?
| | Explore Demo | Account |
|---|---|---|
| Dashboard, forecasts, risk, reports | Yes | Yes |
| Easy screen, voice and AI assistant | Yes | Yes |
| Daily AI and voice allowance | Smaller | Larger |
| Records saved and shared between devices | No, they are gone when you close the page | Yes |
| Password, recovery code, account deletion | Not needed | Yes |

### Your data
- Passwords are stored only as one-way hashes.
- AI features send the needed information to Featherless AI, and Hindi and English voice goes to gnani.ai. Both are outside services.
- Records are not end-to-end encrypted: whoever runs the site can read them.
- You can delete your account and records at any time.
- The full policy is at `/privacy`.

CashFlow AI gives educational estimates. It is not financial advice.

---

## For developers

### Tech stack
| Layer | Used |
|---|---|
| Frontend | HTML, CSS, plain JavaScript (no framework, no build step) |
| Charts | Chart.js 4.4.7 from jsDelivr, pinned with an integrity hash |
| Motion | GSAP 3.13 and ScrollTrigger (kept in `main frontend/vendor/`) |
| Speech | gnani.ai Vachana (Hindi, English); Web Speech API otherwise |
| Backend | Python 3.9+ standard library HTTP server |
| Database | SQLite locally, PostgreSQL (`psycopg` 3) in production |
| AI | Featherless AI, OpenAI-compatible API |
| Hosting | Vercel (live, with Neon Postgres) or Render |

### Architecture
```mermaid
flowchart LR
    B["Browser: HTML, CSS, JS"] -->|JSON, session cookie| S[Python server]
    S --> D[(SQLite or Postgres)]
    S -->|API key stays here| F[Featherless AI]
    S -->|API key stays here| G[gnani.ai voice]
```
The forecast and risk score are calculated in the browser. The server stores data, handles accounts and passes AI and voice requests on. On Vercel the same server code runs as a function (`api/index.py`).

### Run it
```bash
python backend/server.py                 # http://127.0.0.1:8080
python backend/server.py --host 0.0.0.0  # also reachable from a phone on your network
```
No packages are needed with SQLite. Copy `backend/.env.example` to `backend/.env`, then add `FEATHERLESS_API_KEY` (from an account with credit) for AI and `GNANI_API_KEY` for gnani.ai voice. AI and voice work for signed-in users and demo visitors. Voice input needs `localhost` or HTTPS.

### Settings
| Variable | Purpose | Default |
|---|---|---|
| `FEATHERLESS_API_KEY` | Required for AI | none |
| `GNANI_API_KEY` | Enables gnani.ai voice | none |
| `GNANI_VOICE` | Read-aloud voice | `Shivani` |
| `VOICE_DAILY_PER_USER`, `VOICE_DAILY_TOTAL` | Voice calls per day | 150, 2000 |
| `FEATHERLESS_MODEL` | Text model | `Qwen/Qwen2.5-7B-Instruct` |
| `FEATHERLESS_VISION_MODEL` | Bill-photo model | `Qwen/Qwen2.5-VL-7B-Instruct` |
| `DATABASE_URL` | Use Postgres instead of SQLite | empty |
| `CONTACT_EMAIL` | Shown in the privacy policy | none |
| `AI_DAILY_PER_USER` | AI calls per account per day | 60 |
| `AI_DAILY_TOTAL` | AI calls by all accounts per day | 1000 |
| `DEMO_AI_PER_VISITOR`, `DEMO_AI_TOTAL` | AI calls by demo visitors per day | 20, 200 |
| `DEMO_VOICE_PER_VISITOR`, `DEMO_VOICE_TOTAL` | Voice calls by demo visitors per day | 40, 400 |

### How the forecast works
A **discrete-event simulation**: monthly income and expenses, plus your planned events, are sorted by day and applied to the opening balance one at a time. When income and an expense fall on the same day, the expense goes first, so the estimate errs on the cautious side. The result gives the final balance, the lowest balance and the first day money runs short.

The **risk score** (0 to 100) is an illustrative indicator, not a validated financial assessment:

| Part | Weight |
|---|---|
| Liquidity (months of expenses covered by cash) | 30% |
| Expense-to-income ratio | 20% |
| Monthly shortfall | 20% |
| Simulated low point | 30% |

A predicted shortage raises the score to at least 75, and negative cash to at least 90.

The purchase check is calculated in code: **red** if money runs short, **yellow** if the lowest balance falls below one month of expenses, otherwise **green**. AI only words the explanation.

### Sync
- Changes are saved as you work and kept in the browser until the server confirms them.
- Each save carries a version number. If another device saved first, the server answers `409` and the browser merges the two sets of edits record by record.

### API
| Method and path | Purpose |
|---|---|
| `GET /api/health` | Health check |
| `GET /api/me` | Current user and workspace |
| `POST /api/register`, `/api/login`, `/api/logout` | Accounts |
| `POST /api/reset` | New password using a recovery code |
| `POST /api/password`, `/api/recovery-code` | Change password, issue a new code |
| `POST /api/account/delete` | Delete the account and its records |
| `PUT /api/workspace` | Save profile, transactions and planned events |
| `GET /api/ai/status` | Whether AI is configured |
| `POST /api/ai/chat` | Streaming assistant |
| `POST /api/ai/entry`, `/api/ai/receipt` | Words or bill photo to a transaction |
| `POST /api/ai/explain` | Plain-language purchase explanation |
| `GET /api/voice/status` | Whether gnani.ai voice is on |
| `POST /api/voice/transcribe` | WAV recording to text |
| `POST /api/voice/speak` | Text to MP3 |

### Security
- scrypt password hashing; HttpOnly, SameSite cookies (Secure over HTTPS); session tokens stored as hashes
- One-time recovery codes for password reset, so no email service is needed
- Rate limits on sign-in, sign-up, API calls and AI use
- Origin check on writes, input validation, parameterised SQL
- Content Security Policy, HSTS and frame blocking
- Only the two frontend folders are served; path traversal is rejected
- AI and voice keys never reach the browser
- Demo visitors have separate, smaller AI and voice caps, counted by hashed network address

### Deploy on Render
1. In Render choose **New → Blueprint** and pick this repository. `render.yaml` creates the web service and a Postgres database.
2. Enter `FEATHERLESS_API_KEY`, `GNANI_API_KEY` and `CONTACT_EMAIL` when asked.

The free plan suits demos only: the service sleeps when idle and free Postgres databases expire.

### Deploy on Vercel
1. Create a Postgres database (for example Neon, from Vercel's **Storage** tab) and use its pooled connection string.
2. Import this repository and set `DATABASE_URL`, `FEATHERLESS_API_KEY`, `GNANI_API_KEY` and `CONTACT_EMAIL`. `vercel.json` handles the rest and runs the function in Singapore (`sin1`); change `regions` if your database is elsewhere.

On Vercel, chat replies may arrive all at once instead of word by word, and the per-minute limits apply per instance. The daily AI caps and sign-in limits are stored in the database.

### Backups
```bash
python backend/backup.py                  # writes backups/cashflow-<time>.json
python backend/backup.py --restore FILE   # loads into an empty database
```
The file holds every user's records and password hashes, so keep it private. For a hosted database, set `DATABASE_URL` to a connection string reachable from your computer (Neon: the unpooled one; Render: the external one, after allowing your IP) and install `requirements.txt`.

### Project layout
```
api/index.py      Vercel entry point
backend/          server.py (HTTP and API), db.py (storage), backup.py
main frontend/    the app
  script.js         core app, forecast, risk, reports, chat
  simple.js         large-button screen
  api.js            sign-in and sync
  account.js        password reset and account settings
  gnani.js          Hindi and English voice through gnani.ai
  motion.js         GSAP animations
  vendor/           GSAP and ScrollTrigger
  audio.js          read-aloud and voice input
  personalize.js    per-profession layout
  privacy.html      privacy policy
landingpage/      public front page (motion.js holds its animations)
public/           static root for Vercel
graphify-out/     code map
requirements.txt  Postgres driver (hosting only)
vercel.json       Vercel settings
render.yaml       deployment blueprint
```

### Known limits
- Forecasts assume the same income and expenses each month, apart from the events you add.
- gnani.ai has no Odia, so Odia voice depends on the device.
- Recordings are limited to about 28 seconds.
- AI features stop working when the Featherless account has no credit; forecasts, risk and the purchase answer still work.
- No automated test suite is included in the repository.

---

## Sponsor technology

### Featherless AI
[Featherless](https://featherless.ai) runs the open models behind every AI feature.

| Feature | What the user sees | Model |
|---|---|---|
| Chat assistant | Answers about their own cash flow | Qwen2.5 7B Instruct |
| Spoken or typed entry | "Bought seeds for 450" becomes a transaction | Qwen2.5 7B Instruct |
| Bill photo | A photo becomes a transaction | Qwen2.5 VL 7B Instruct |
| Purchase explanation | Two short sentences in the user's language | Qwen2.5 7B Instruct |

Without AI, amounts that are typed or spoken are still read on the device and the purchase answer is still calculated.

### gnani.ai
[gnani.ai](https://gnani.ai) Vachana APIs handle voice in Hindi and English, for accounts and demo visitors.

| Feature | What the user sees | Model |
|---|---|---|
| Speech to text | Speaking an entry, a purchase or a question | Prisma v3.0 |
| Text to speech | The Listen buttons and spoken replies | Timbre v3.0 |

Odia and any gnani.ai failure fall back to the browser's own speech engine.

### Graphify
[Graphify](https://graphify.com) generated a code map of the core app. Open `graphify-out/graph.html` in a browser, or read [GRAPH_REPORT.md](graphify-out/GRAPH_REPORT.md). It was built before the Vercel, gnani.ai and animation files were added.
