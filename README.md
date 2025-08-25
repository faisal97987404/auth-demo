# Auth System (KeyAuth-style) — Server + Admin Panel

This bundle contains:
- **Server**: Node.js + Express + MongoDB
- **Admin Panel**: Next.js (React)

## Quick Start

### 1) Server
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run dev
# Server runs at http://localhost:4000
```

**Endpoints:**
- `POST /api/init` — init/version check `{ name, ownerid, secret, ver }`
- `POST /api/register` — `{ username, password, hwid? }`
- `POST /api/login` — `{ username, password, hwid? }` → returns `blob` (base64 JSON)
- `POST /api/check` — `{ sessionid }`
- `POST /api/key/create` — `{ count, subscription, createdBy }` (admin-only in prod)
- `POST /api/key/redeem` — `{ username, key }`
- `POST /api/subs/extend` — `{ username, subName, days }`
- `POST /api/vars` — `{ action: "get"|"set", name, value?, app }`
- `POST /api/user-vars` — `{ action: "get"|"set", username, varName, varValue? }`
- `POST /api/admin` — actions: `ban|unban|flag|reset-hwid|list-users`

> Responses with sensitive data are returned as `{ blob: <base64> }` where the blob is base64 JSON. Use TLS (HTTPS) in production. You can swap `wrap/unwrap` with true AES if you prefer.

### 2) Admin Panel
```bash
cd ../admin-panel
npm install
npm run dev
# Admin UI at http://localhost:3000
```

- Default "admin" login is client-side only (demo).
- Update API base URLs inside pages (defaults to `http://localhost:4000`).

### 3) Deploy
- **Server**: Any Node host (Railway, Render, VPS). Vercel can host serverless but this project uses Express; for Vercel, split endpoints to API routes.
- **MongoDB**: Use MongoDB Atlas and set `MONGO_URI` in `.env`.
- **Admin Panel**: Vercel or any static/Node host.

## What’s Included vs KeyAuth
- ✅ Login/Register/HWID
- ✅ License keys (create/redeem)
- ✅ Multi-subscriptions
- ✅ Global variables & per-user variables
- ✅ Basic webhooks helper
- ✅ Admin actions (ban/unban/flag/reset HWID/list)
- ✅ Base64-wrapped responses (swap for AES if needed)
- ❌ Multi-app / teams / resellers (extendable)
- ❌ Advanced analytics, file delivery, SDKs (customize as needed)

## Security Notes
- Add proper **admin authentication** and **rate limiting** to `/api/admin` and key creation endpoints.
- Always run behind **HTTPS**.
- Replace base64 wrapping with true encryption if required end-to-end.
