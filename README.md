# Musically

Musically is a small music-catalog app split into a React frontend and three TypeScript/Express services. The frontend calls the services directly; this repository does not include a separate API gateway.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, React Router, Axios, Tailwind CSS 4 |
| User service | Node.js, TypeScript, Express, MongoDB/Mongoose, bcrypt, JSON Web Tokens |
| Song service | Node.js, TypeScript, Express, Neon serverless Postgres, Redis |
| Admin service | Node.js, TypeScript, Express, Neon serverless Postgres, Cloudinary, Multer, Redis, Axios |
| Quality/tooling | ESLint 9, TypeScript, npm |

## System design

```mermaid
flowchart LR
    Browser["React frontend :5173"]
    User["User service :5000"]
    Song["Song service :5001"]
    Admin["Admin service :5002"]
    Mongo[("MongoDB<br/>Spotify database")]
    Neon[("Neon Postgres<br/>albums + songs")]
    Redis[("Redis<br/>optional cache")]
    Cloud["Cloudinary<br/>album art + audio"]

    Browser -->|"register, login, profile, playlist"| User
    Browser -->|"read albums and songs"| Song
    Browser -->|"admin uploads and deletes"| Admin
    User -->|"users, password hashes, saved song IDs"| Mongo
    Song -->|"catalog queries"| Neon
    Song -.->|"cache reads/writes"| Redis
    Admin -->|"catalog writes"| Neon
    Admin -.->|"cache invalidation"| Redis
    Admin -->|"validate JWT via profile endpoint"| User
    Admin -->|"upload media"| Cloud
    Cloud -->|"asset URLs"| Neon
```

### Request flows

- **Authentication:** the frontend registers or logs in through the user service. Passwords are bcrypt-hashed in MongoDB; the service returns a JWT. Protected frontend requests send the token in the `token` header. The admin service checks that token by calling the user service's profile endpoint.
- **Catalog browsing:** the frontend loads album and song lists from the song service. The song service reads the Neon Postgres catalog and can cache the lists and album details in Redis.
- **Catalog management:** an admin uploads album art or audio through the admin service. Media is uploaded to Cloudinary and the resulting URL is stored in Neon. The admin service clears relevant Redis catalog keys after writes.
- **Saved songs:** the user service exposes a protected endpoint to toggle song IDs in a user's playlist. The frontend playlist page reads the saved IDs and matches them against the song catalog; a save/remove control is not yet surfaced in the current frontend.

The current frontend player updates selected-track and play/pause UI state; it does not yet stream the song's `audio` URL.

## Services and API routes

| Service | Default URL | Routes |
| --- | --- | --- |
| User | `http://localhost:5000` | `POST /api/v1/user/register`, `POST /api/v1/user/login`, `GET /api/v1/user/me`, `POST /api/v1/song/:id` |
| Song | `http://localhost:5001` | `GET /api/v1/album/all`, `GET /api/v1/song/all`, `GET /api/v1/album/:id`, `GET /api/v1/song/:id` |
| Admin | `http://localhost:5002` | `POST /api/v1/album/new`, `POST /api/v1/song/new`, `POST /api/v1/song/:id`, `DELETE /api/v1/album/:id`, `DELETE /api/v1/song/:id` |
| Frontend | `http://localhost:5173` | Vite development server |

## Run locally

Use Node.js 20.19 or later and npm. Each service needs its own untracked `.env` file. Do not commit credentials.

1. Configure `user service/.env`:

   ```dotenv
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
   JWT_SEC=<long-random-secret>
   PORT=5000
   ```

2. Configure `song service/.env`:

   ```dotenv
   DB_URL=<neon-postgres-connection-string>
   REDIS_URL=<optional-redis-connection-url>
   PORT=5001
   ```

3. Configure `admin service/.env`:

   ```dotenv
   DB_URL=<same-neon-postgres-connection-string>
   User_URL=http://localhost:5000
   Cloud_Name=<cloudinary-cloud-name>
   Cloud_Api_Key=<cloudinary-api-key>
   Cloud_Api_Secret=<cloudinary-api-secret>
   REDIS_URL=<optional-redis-connection-url>
   PORT=5002
   ```

   The admin service creates the `albums` and `songs` tables on startup. Redis can be omitted; catalog caching is optional.

4. In four terminals, install and start each project:

   ```bash
   cd "user service" && npm install && npm run dev
   cd "song service" && npm install && npm run dev
   cd "admin service" && npm install && npm run dev
   cd frontend && npm install && npm run dev
   ```

   The frontend defaults to the three URLs above. If you change ports or hosts, set `VITE_USER_SERVICE_URL`, `VITE_SONG_SERVICE_URL`, and `VITE_ADMIN_SERVICE_URL` in `frontend/.env`.

5. Open `http://localhost:5173`. Create an account to exercise registration/login. To access catalog management, promote that account's `role` to `admin` in MongoDB; new accounts default to the `user` role.

## Local checks

Run these checks without starting external services:

```bash
npm run build --prefix "user service"
npm run build --prefix "song service"
npm run build --prefix "admin service"
npm run build --prefix frontend
npm run lint --prefix frontend
npm audit --prefix "user service"
npm audit --prefix "song service"
npm audit --prefix "admin service"
npm audit --prefix frontend
```

The builds, frontend lint, and dependency audits were verified locally. Full authenticated catalog/upload flows require working MongoDB, Neon, and Cloudinary credentials (and Redis if caching is enabled); no service `.env` files are included in this repository.

## Deploy

GitHub Pages hosts only the static frontend. The APIs and data stores must be hosted separately. This repo includes `.github/workflows/deploy-pages.yml`; after all three API URL variables are set, it builds `frontend` and publishes it to Pages on pushes to `main` or a manual workflow run. Until then, the workflow safely skips deployment.

### Deploy the APIs and data services

One workable setup is Railway for the three Node services, with MongoDB Atlas, Neon, Upstash Redis, and Cloudinary as managed services:

1. Create a Railway project and add this GitHub repo as **three separate services**. Set each service's root directory to `user service`, `song service`, or `admin service`. Set build command to `npm ci && npm run build` and start command to `npm start`.
2. In MongoDB Atlas, create a database user and database. Add a network access rule restricted to the Railway service's outbound IP range where available. Set Railway user-service variables `MONGO_URI` and `JWT_SEC`. `PORT` is supplied by Railway.
3. Create a Neon Postgres project. Set `DB_URL` on both the song and admin Railway services to its connection string.
4. Create an Upstash Redis database and set `REDIS_URL` on the song and admin services. Redis is optional; the services run without it.
5. Create a Cloudinary account and set `Cloud_Name`, `Cloud_Api_Key`, and `Cloud_Api_Secret` on the admin service.
6. Generate a public Railway domain for each API. Set the admin service's `User_URL` to the user service's public base URL (without `/api/v1`). Confirm the admin service is on port `5002` or use Railway's injected `PORT`.
7. Once all three APIs are live, copy their HTTPS base URLs (without `/api/v1`) for the Pages configuration below.

The admin service creates the Neon `albums` and `songs` tables when it starts. New user accounts have the `user` role by default; change an account's role in MongoDB to `admin` to use catalog-management routes.

### Configure and publish the frontend

In the GitHub repo, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. Then open **Settings → Secrets and variables → Actions → Variables** and add these repository variables:

| Variable | Value |
| --- | --- |
| `USER_SERVICE_URL` | HTTPS base URL for the user service |
| `SONG_SERVICE_URL` | HTTPS base URL for the song service |
| `ADMIN_SERVICE_URL` | HTTPS base URL for the admin service |

Push to `main` or run **Deploy frontend to GitHub Pages** from the **Actions** tab. The workflow skips deployment until all three API URL variables are set. On success, the site URL is shown in the workflow's `github-pages` deployment environment. Frontend API URLs are public configuration, not secrets; keep database credentials and Cloudinary secrets only in Railway's service variables.

### End-to-end smoke check after deployment

Open the Pages URL and verify:

1. The home page loads album and song data from the song service.
2. Register and log in; verify the user service responds and the profile stays signed in after a refresh.
3. Promote the account to `admin` in MongoDB, then open `/admin/dashboard` and upload an album and a song. Check that media appears in Cloudinary and catalog rows appear in Neon.
4. Open an album and song, and verify catalog updates appear after Redis cache invalidation.

GitHub Pages cannot run the APIs or connect directly to MongoDB/Redis. If the hosted APIs are unavailable, check Railway logs and service variables first; if direct links to nested frontend routes return 404, verify the Pages workflow deployed `frontend/dist/404.html`.
