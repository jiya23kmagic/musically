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
