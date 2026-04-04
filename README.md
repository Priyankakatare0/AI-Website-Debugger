# Smart Website Debugger

A full-stack web application that analyzes website health and debugging signals, then presents actionable insights.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Data: MongoDB (for auth/history, based on models)

## Project Structure

```text
client/   # React frontend (UI, pages, components)
server/   # Express backend (routes, controllers, services, diagnostics)
```

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB connection string (if required by your server config)

## Setup

1. Clone the repository and open the project folder.
2. Install dependencies:

```bash
cd client
npm install

cd ../server
npm install
```

3. Configure environment variables in `server/.env`.

## Run the App

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

Then open the local URL shown by Vite (usually `http://localhost:5173`).

## Main Backend Routes

- Auth: `/api/auth`
- Analyze: `/api/analyze`
- History: `/api/history`

## Scripts (Typical)

In both `client` and `server`:

- `npm run dev` - start development server
- `npm run build` - build for production (if configured)
- `npm start` - run production server (server only, if configured)

## Notes

- Diagnostics logic lives under `server/diagnostics/`.
- Analysis orchestration is in `server/services/analyzeService.js`.
- Keep secrets only in `.env` and never commit sensitive values.

## License

Add your license information here.
