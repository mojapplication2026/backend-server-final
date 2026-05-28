# Test Backend Server

A small Express + TypeScript API for task management, backed by PostgreSQL.

## Project structure

- `src/`
  - `listen.ts` — app entry point that starts the server
  - `server.ts` — Express app and route definitions
  - `controllers/` — request handlers for task endpoints
  - `models/` — Postgres query functions and database logic
  - `database/` — connection and database seed logic
  - `errors/` — custom error handlers
  - `types.ts` — shared TypeScript types
- `dist/` — compiled JavaScript output after TypeScript build
- `docker-compose.yml` — Docker Compose setup for API + PostgreSQL
- `Dockerfile` — multi-stage image build for production
- `.env.development`, `.env.production` — environment configuration files
- `package.json` — scripts and dependency definitions
- `endpoints.json` — documented API endpoints

## Requirements

- Node.js 20+ (recommended)
- npm
- Docker and Docker Compose (for containerized workflow)
- PostgreSQL if running without Docker

## Installation

```bash
npm install
```

## Environment

The project uses `dotenv` for Postgress DB configuration. You will need to create two files to run this server locally and/or in a docker container.

### Locally

.env.development

### Docker

.env.production(this is loaded into the docker container when composing so make sure this is included.)

### Production env file

.env.production will be needed for docker. Here are the variables you will need.

```env
PGHOST=
PGUSER=
PGDATABASE=
PGPASSWORD=
PGPORT=
```

You can set these accordingly but in the **env.production** file, PGHOST must be 'db' in order that the API resolves the database service correctly inside Docker. For the purposes or running this quickly and with it being a test repository, you can set the port to the default of 5432 and the PGDATABASE, PGPASSWORD and PGUSER as 'postgres'.

### Running locally

.env.development - You will have to have postgres installed in order to run this locally. You can find install instructions here:

[Postgres Installation](https://www.postgresql.org/download/)

You can set your .env file up as follows

```env
//for mac
PGDATABASE=
PGUSER=
PGPORT=

//windows
PGDATABASE=
PGUSER=
PGPORT=
PGUSER=
PGPASSWORD=
```

## Seed the database locally

The project includes a seed script in `src/database/seed.ts`.

```bash
npm run build && npm run run-seed-local
```

## Tests

Run Jest tests:

```bash
npm test
```

## Build

Compile TypeScript to JavaScript:

## Run locally

Build and start the server:

```bash
npm run build &&  npm run run-server
```

The server will now be listening on port `8083`. Try the below links to confirm local version of server is running.

> http://localhost:8083/api/healthcheck

> http://localhost:8083/api/tasks

## Running Docker - must have .env.production file created!

### Docker Compose

Start the API and PostgreSQL together:

```bash
docker compose  --env-file .env.production up -d
```

Try the below links to confirm local version of server is running.

> http://localhost:8082/api/healthcheck

> http://localhost:8082/api/tasks

Stop and remove containers:

```bash
docker-compose down
```

## API Endpoints

### Health check

- `GET /api/healthcheck`
- Response: `200` with `{ msg: "Server is listening and excepting requests!" }`

### Tasks

You can find detailed endpoint information in the **endpoints.json** file.

- `GET /api/tasks`
  - Returns all tasks sorted by `due_date`.
- `GET /api/tasks/:task_id`
  - Returns a single task by ID.
- `POST /api/tasks`
  - Creates a new task.
  - Body example:
    ```json
    {
      "title": "Write tests",
      "description": "Add unit tests for the task API",
      "status": false,
      "due_date": "2026-06-15"
    }
    ```
- `PATCH /api/tasks/:task_id`
  - Updates only the `status` field.
  - Body example:
    ```json
    {
      "status": true
    }
    ```
- `DELETE /api/tasks/:task_id`
  - Deletes the task.
