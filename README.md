# Hygrasp

A voice-first classroom learning prototype. The original teacher recording stays in memory only and is never played, downloaded, or shared; students see only the teacher-approved Study Pack.

## Prerequisites

- Local development: Node.js 24.x with Corepack (the project pins pnpm 12.3.4).
- Docker launch: Docker Engine or Docker Desktop with the Docker Compose v2 plugin.
- No `.env` file, API key, or paid external service is required. The processing and Study Pack use demo-safe local data; `.env.example` documents that no variables are currently needed.

## Run locally

From the repository root, enable Corepack, install the locked dependencies, and start the Vite development server:

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The development server binds to port `3000` and fails clearly if that port is already occupied.

## Run with Docker

From the repository root, run this single launch command:

```sh
docker compose up --build
```

Compose builds the static production bundle and serves the actual Hygrasp app on host port `3000` (`3000:3000`). Open [http://localhost:3000](http://localhost:3000). No `.env` file or secrets are needed. Stop with `Ctrl+C` or run `docker compose down`.

To explicitly check a clean image build without cached build layers, run `docker compose build --pull --no-cache` before `docker compose up`.

## For hackathon judges

Clone this public repository, enter its root directory, and run `docker compose up --build`; then visit [http://localhost:3000](http://localhost:3000). This launch path needs Docker Compose v2 but no Node installation, environment setup, or API credentials.

## Production build

Run `pnpm build` to create the static production bundle in `dist/`.

## Demo flow

Dashboard → Lecture Setup → Start Recording (grant microphone permission when prompted) → Live Lesson Capture → End Lecture → Processing → review the Study Pack → Share with Class. If no microphone is available, choose **Continue without microphone** to exercise the same demo flow safely. Use **Restart demo** to stop any active capture and return to the dashboard.
