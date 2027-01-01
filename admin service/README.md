# Admin service

Admin API for creating and deleting albums and songs, and uploading song thumbnails.

## Configuration

Set these variables in an untracked `.env` file:

- `DB_URL` — Neon database connection string
- `User_URL` — base URL for the user service
- `Cloud_Name`, `Cloud_Api_Key`, `Cloud_Api_Secret` — Cloudinary credentials
- `REDIS_URL` — optional Redis connection URL
- `PORT` — optional HTTP port (defaults to `5000`)

## Run

```bash
npm install
npm run dev
```

`npm run build` compiles the service and `npm start` runs the compiled output.
