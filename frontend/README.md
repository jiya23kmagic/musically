# Musically frontend

Responsive React + TypeScript client for the user, song, and admin services.

## Run locally

```bash
npm install
npm run dev
```

By default the frontend expects the user service at `http://localhost:5000`, the song service at `http://localhost:5001`, and the admin service at `http://localhost:5002`. Override them in an untracked `.env` file with `VITE_USER_SERVICE_URL`, `VITE_SONG_SERVICE_URL`, and `VITE_ADMIN_SERVICE_URL`.

`npm run build` creates the production bundle, `npm run lint` checks the source, and `npm run preview` serves the built bundle.
