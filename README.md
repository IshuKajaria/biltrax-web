# biltrax-web

Standalone React web portal for L2/L3/admin users to search Biltrax leads and
assign them to a sales officer. Talks only to `biltrax-service`'s API — no
dependency on the core Spring Boot backend.

## Local setup

```bash
npm install
cp .env.example .env   # point at your running biltrax-service
npm run dev            # http://localhost:5173
```

Requires `biltrax-service` running locally (see `../biltrax-service/README.md`)
with at least one seeded `BiltraxUser` to log in as.

## Pages

- `/login` — phone number + WhatsApp OTP (Screen 1)
- `/search` — search Biltrax leads, assign to a sales officer with a manual
  opportunity-value entry (Screen 2)

## Deploying (Vercel)

1. Push this repo to GitHub, import it in Vercel (Vite preset auto-detected).
2. Set env var `VITE_BILTRAX_API_BASE_URL` to your deployed `biltrax-service` URL.
3. `vercel.json` in this repo adds the SPA catch-all rewrite — without it,
   direct navigation or a refresh on `/search` 404s, since this app uses
   client-side routing (`react-router-dom`) and Vercel's static file server
   otherwise has no `/search` file to serve.
