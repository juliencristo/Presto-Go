# How to start the project using Node Package Manager

Some scripts have been created in order to use Node Package Manager commands to do everything.

To copy the environnement variables (from the example file), start the application, and run the migrations and seeds, you can use the following commands:

```bash
npm run docker:start
npm run prisma:initiate
```

> ⚠️ If you have issue on a Windows environment, you can use `windocker:start` instead of `docker:start`.

A few commands are available to stop, restart, or reset the containers:

```bash
npm run docker:stop
npm run docker:restart
npm run docker:reset
```

The `docker:reset` command will stop and remove the containers and the volumes, and then start the containers again, running the migrations and seeders.

## Interacting with the containers

To install new packages, you can use the following command:

```bash
npm run docker:install
```

> It is the equivalent of using `npm install` in the container.

To run command with Prisma, you can use the following command:

```bash
npm run docker:execute prisma
```

> It is the equivalent of using `npx prisma` in the container.

---

# How to start the project (without using Node Package Manager)

- Copy the `.env.example` file to `.env` and fill in the environment variables.

```bash
cp .env.example .env
cp ./apollo-server/.env.example ./apollo-server/.env
```

- Start the project with Docker Compose:

```bash
docker compose up -d
```

## Aliases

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