# Hygrasp

A voice-first classroom learning prototype. The original teacher recording stays in memory only and is never played, downloaded, or shared; students see only the teacher-approved Study Pack.

## Run locally

Install dependencies with `pnpm install`, then start the development server with `pnpm dev` at [http://localhost:3000](http://localhost:3000). The app needs no environment variables or external services; `.env.example` is provided for reference.

## Run with Docker

With Docker Engine and the Compose plugin installed, run:

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Compose builds the static production bundle and serves it on port `3000`; no `.env` file or secrets are needed. Stop it with `Ctrl+C` (or run `docker compose down`).

## Production build

Run `pnpm build` to create the static production bundle in `dist/`.

## Demo flow

Dashboard → Lecture Setup → Start Recording → Live Lesson Capture → End Lecture → Processing → Study Pack → Teacher Review → Approve & Publish → Share with Class. Use **Reset demo** to stop any active capture and return to the dashboard.
