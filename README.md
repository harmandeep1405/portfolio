# Harmandeep Singh – Portfolio

React (Vite) front end plus a Node/Express API for the contact form.

## Run it

Open two terminals.

```bash
# Terminal 1: API on http://localhost:3001
cd server
npm install
npm run dev

# Terminal 2: site on http://localhost:5173
cd client
npm install
npm run dev
```

Contact messages are saved to `server/messages.jsonl`.

## Edit your content

Everything you'd change (projects, skills, links) lives in `client/src/data.js`.

## Deploy

- Front end: `cd client && npm run build`, then host the `dist` folder. Set `VITE_API_URL` to your API's URL before building.
- API: host `server` on any Node host and set `CLIENT_ORIGIN` to your site's URL.
