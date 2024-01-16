# Apollo Server

## How to start the project

- Copy the `.env.example` file to `.env` and fill in the environment variables.

```bash
cp .env.example .env
cp ./apollo-server/.env.example ./apollo-server/.env
```

- Start the project with Docker Compose:

```bash
docker compose up -d
```

#### Aliases

```bash
alias @npm="docker compose exec apollo-server npm"
alias @prisma="docker compose exec apollo-server npx prisma"
```

These commands allow to use `@npm` and `@prisma` instead of `docker compose exec apollo-server npm` and `docker compose exec apollo-server npx prisma`.

### Create or run the migrations

```bash
@prisma migrate dev --name init
```

If the migration files already exists, you can run the migration with the following command:

```bash
@prisma migrate dev
```

### Run the seeds

```bash
@prisma db seed
```