# Song service

Read-only API for listing albums and songs, with optional Redis response caching.

## Configuration

Set `DB_URL` to the Neon database connection string. `REDIS_URL` is optional; when set, it enables Redis caching. `PORT` is optional and defaults to `5001`.

## Run

```bash
npm install
npm run dev
```

`npm run build` compiles the service and `npm start` runs the compiled output.

Routes are mounted under `/api/v1`: `GET /album/all`, `GET /song/all`, `GET /album/:id`, and `GET /song/:id`.
