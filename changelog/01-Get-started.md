# 01 - Get started

### Tools and technologies
We'll use the following tools and technologies:
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [PostgreSQL](https://www.postgresql.org/)
- [PostGIS](https://postgis.net/)
- [Adminer](https://www.adminer.org)
- [GraphQL](https://graphql.org/)
- [Prisma](https://www.prisma.io/)
> [Prisma: Start from scratch](https://www.prisma.io/docs/getting-started/setup-prisma/start-from-scratch/relational-databases-typescript-postgresql)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
> [Apollo Server: Getting started](https://www.apollographql.com/docs/apollo-server/getting-started)
- [TypeScript](https://www.typescriptlang.org/)

## 1. Initialize a Node.js project with Apollo Server

💡 Despite minor differences, the following steps follow the [Apollo Server: Getting started](https://www.apollographql.com/docs/apollo-server/getting-started) guide.

### 1.1. Initialize a Node.js project with Apollo Server

First, we initialize a Node.js project in the `apollo-server` folder.

```bash
cd apollo-server
npm init --yes && npm pkg set type="module"
```

The project directory now contains a package.json file.
We install the necessary dependencies for Apollo Server.

```bash
npm install @apollo/server graphql
```

### 1.2. Set up with TypeScript

First, we create a `src` folder to store the TypeScript code.
```bash
mkdir src
```

Then, we create a `src/index.ts` file to start the Apollo Server.
```bash
touch src/index.ts
```

We install the necessary dependencies for TypeScript. 
We'll use [`tsx`](https://www.npmjs.com/package/tsx) to watch the TypeScript files while developing.

```bash
npm install --save-dev tsx typescript @types/node
```

Next, we create a `tsconfig.json` file to configure TypeScript.

```bash
touch tsconfig.json
```

<details>
<summary><code>tsconfig.json</code></summary>

```json
{
  "compilerOptions": {
    "rootDirs": ["src"],
    "outDir": "dist",
    "lib": ["es2020"],
    "target": "es2020",
    "module": "esnext",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "types": ["node"]
  }
}
```

</details>

Finally, we update the `package.json` file to add the `compile`, `start` and `watch` scripts.

<details>
<summary><code>package.json</code></summary>

```json
{
  "name": "apollo-server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "compile": "tsc",
    "start": "npm run compile && node ./dist/index.js",
    "watch": "tsx watch ./src/index.ts"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "dependencies": {
    "@apollo/server": "^4.10.0",
    "graphql": "^16.8.1"
  },
  "devDependencies": {
    "@types/node": "^20.11.1",
    "tsx": "^4.7.0",
    "typescript": "^5.3.3"
  }
}
```

</details>

## 2. Create a Docker Compose file

We'll use 3 services:
- A database: Postgres with PostGIS extension
- A database management tool: Adminer
- A GraphQL application server: Apollo Server

We'll start by creating only the GraphQL application server. The two other services will be added later in the project.

We'll create a `docker-compose.yml` file at the root of the project.

> ⚠️ If you are (within your terminal) in the `./apollo-server` folder, go back to the root of the project.

```bash
touch docker-compose.yml
```

<details>
<summary><code>docker-compose.yml</code></summary>

```yml
version: "3.7"

networks:
  presto-network:
    driver: bridge

services:
  apollo-server:
    build:
      context: .
      dockerfile: docker-configuration/apollo-server/Dockerfile
    restart: on-failure
    volumes:
      - ./apollo-server:/app/apollo-server
      - /app/apollo-server/node_modules
    ports:
      - "4005:4005"
    networks:
      - presto-network
```

</details>

The `docker-compose.yml` file use a Dockerfile to build the Apollo Server image.

<details>
<summary><code>docker-configuration/apollo-server/Dockerfile</code></summary>

```Dockerfile
FROM node:lts-alpine3.18

WORKDIR /app/apollo-server

# The package.json file is copied separately to avoid re-installing dependencies (using the cache).
# It could happen if the source code changes but not the dependencies.
COPY ./apollo-server/package.json ./
RUN npm install

COPY ./apollo-server ./

EXPOSE 4005

CMD ["npm", "run", "watch", "--host", "0.0.0.0"]
```

</details>

We can now start the Apollo Server service.

```bash
docker-compose up -d
```

The `-d` option allows to run the containers in the background. It can be omited to see the logs of the containers in real time. If you use the `-d` option, you can see the logs of the containers with the following command:

```bash
docker-compose logs -f
```

The `-f` option allows to follow the logs in real time.

### Bonus: Using an alias to run `npm` commands inside the container

We can create an alias to be able to install the dependencies of the Apollo Server project directly inside the container.

```bash
alias @npm="docker-compose exec apollo-server npm"
```

Using `@npm` is now equivalent to using `npm` inside the container, but can be down at the root of the project to install the dependencies of the Apollo Server application.

---

We should now have all the necessary tools to start the Apollo Server application (without the database). 
We'll see how to create an Apollo Server application in the next section.