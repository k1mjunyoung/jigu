# jigu

로켓 발사 일정을 한국 시간과 한국어로 보여 주는 서비스입니다. https://www.jigu.dev

![PC 화면](docs/home-pc.png)

<img src="docs/home-mobile.png" alt="모바일 화면" width="390">

## 구조

```
수집: LL2 API → 수집 스케줄러 → PostgreSQL
조회: 방문자 → Next.js → Spring Boot API → PostgreSQL
```

- `client/`: Next.js 15, React 19, TypeScript, Tailwind CSS
- `server/`: Java 21, Spring Boot, Spring Data JPA, Spring Security, PostgreSQL

외부 API는 IP당 시간당 15회로 제한됩니다. 서버가 정해진 주기로 수집해 DB에 저장하므로, 방문자가 늘어도 호출은 늘지 않습니다.

## 테스트

```bash
cd server && ./gradlew test   # 14개
cd client && npm test         # 43개
```

## Getting Started

The Next.js app lives in `client/`. It reads launches from the server in `server/`, so start the server first (see [Server](#server)). Set `JIGU_API_URL` if the server is not on `http://localhost:8080`. `npm run build` also needs a running server.

Then run the development server:

```bash
cd client
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy on Vercel

Set the project's Root Directory to `client` and set `JIGU_API_URL` to the address of the deployed server. The build calls the server, so deploy the server first.

## Server

The Spring Boot server lives in `server/` (Java 21). It runs with one of three Spring profiles.

| Profile | Database | Database settings | LL2 address |
| --- | --- | --- | --- |
| `local` (default) | PostgreSQL on this machine | `DB_*_LOCAL` | `LL2DEV_BASE_URL` |
| `dev` | remote development database | `DB_*_DEV` | `LL2DEV_BASE_URL` |
| `prod` | production database | `DB_*_PROD` | `LL2_BASE_URL` |

All profiles read their settings from one file, `server/.env`, or from environment variables with the same names, which take precedence. Copy `server/.env.example` to `server/.env` and fill in the values your profile needs. For `local`, create the database once with `createdb jigu`.

```bash
cd server
./gradlew test                              # uses an in-memory database
./gradlew bootRun                           # local
SPRING_PROFILES_ACTIVE=dev ./gradlew bootRun
```

In IntelliJ, set "Active profiles" in the run configuration instead.

To deploy, the host needs a Docker network named `jigu-net` that the database and the reverse proxy are on, and a `server/.env` with the `prod` values.

```bash
cd server
git pull
docker compose up -d --build
```

The container runs the `prod` profile and publishes no port. Point the reverse proxy at `http://jigu-server:8080`.

Only the server calls LL2, and it collects launches in every profile. Set the environment variable `JIGU_COLLECTOR_ENABLED=false` to turn that off. The development API has no practical rate limit but its data lags by a few days. The production API allows 15 requests per hour and the collector uses about 8.
`GET /api/launches?type=upcoming|previous&size=20` and `GET /api/launches/{id}` serve the stored data.

Users sign up with email and password (`POST /api/auth/signup`, `login`, `logout`, `GET /api/auth/me`). Authenticated requests send `Authorization: Bearer <token>`. The client keeps the token in an `httpOnly` cookie.
Comments are read at `GET /api/launches/{id}/comments`, written with `POST` on the same path, and removed by their author with `DELETE /api/comments/{id}`.
