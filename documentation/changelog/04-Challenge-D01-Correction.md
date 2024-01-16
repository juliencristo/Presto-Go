# 04 - Challenge #01 - Correction

## 1. Entity Relationship Diagram

The relationships between the entities are the following:
- A `Manager` manages one or more `Restaurant`s.
- A `Restaurant` has one or more `Cuisine`s.
- A `Restaurant` is located in one `City`.
- A `City` has one or more `Restaurant`s.

The updated entity relationship diagram is the following:

![Entity Relationship Diagram](../assets/erd-puml.png)

<details>
<summary>PUML</summary>

```puml
@startuml

entity Manager {
   * id
   ---
   * email
   * phone
   * password
   * firstname
   * lastname
}

entity Restaurant {
   * id
   ---
   * name
   * description
   * terrace
   * address
}

entity Cuisine {
   * id
   ---
   * label
}

entity City {
   * id
   ---
   * name
   * postcode
   * coordinates
}

Restaurant ||--o{ City
Restaurant ||--o{ Cuisine
Manager ||--o{ Restaurant

@enduml
```

</details>

## 2. Docker Compose file

The Docker Compose file is the following:

<details>
<summary><code>docker-compose.yml</code></summary>

```yaml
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
      - "5555:5555" # Port used by Prisma Studio
    networks:
      - presto-network
  postgresql:
    # Postgres image with PostGIS extension for geospatial data:
    image: postgis/postgis
    restart: always
    env_file:
      - ./.env
    ports:
      - "5432:5432"
    volumes:
      - postgresql-data:/var/lib/postgresql/data
    networks:
      - presto-network

volumes:
  postgresql-data:
```

> 💡 The version 3.7 is used. The latest version (at the beginning of 2024) is 3.8.

</details>

We added the following service:
- `postgresql` to store the data in a PostgreSQL database using the `postgis/postgis` image. It runs on the port `5432`. A dedicated volume has been defined to persist the data.

A mapping between the port `5555` of the host and the port `5555` of the container has been added to access Prisma Studio (in the `apollo-server` service).

We use an environment file to store the environment variables. It is the following:

<details>
<summary><code>.env</code></summary>

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=presto
POSTGRES_USER=presto-administrator
POSTGRES_PASSWORD=presto-password
```

</details>

We could provide a SQL script to execute when the PostgreSQL service starts, but we will use Prisma to create the database schema and the migrations.

## 3. Schema definition

We'll use Prisma Migrate to create the database schema and the migrations.

> [Using Prisma Migrate](https://www.prisma.io/docs/getting-started/setup-prisma/start-from-scratch/relational-databases/using-prisma-migrate-typescript-postgresql)

Our schema will use an environment variable to define the database URL. We can define it in the `.env` file of the application:

```env
DATABASE_URL=postgres://presto-administrator:presto-password@postgresql:5432/presto
```

The schema definition is the following:

<details>
<summary><code>schema.prisma</code></summary>

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model City {
  id          Int                                  @id @default(autoincrement())
  name        String
  postcode    String                               @unique()
  coordinates Unsupported("geometry(Point, 4326)")
  restaurants Restaurant[]

  @@index([coordinates], name: "location_idx", type: Gist)
}

model Cuisine {
  id          Int          @id @default(autoincrement())
  label       String       @unique()
  restaurants Restaurant[]
}

model Manager {
  id          Int          @id @default(autoincrement())
  email       String       @unique()
  phone       String       @unique()
  password    String
  firstname   String
  lastname    String
  restaurants Restaurant[]
}

model Restaurant {
  id          Int       @id @default(autoincrement())
  name        String    @unique()
  description String    @unique()
  terrace     Boolean   @default(false)
  managerId   Int
  manager     Manager   @relation(fields: [managerId], references: [id])
  cityId      Int
  city        City      @relation(fields: [cityId], references: [id])
  cuisines    Cuisine[]
}
```

</details>

In order to be able to use the geographic data type `geometry(Point, 4326)`, had to define it as a `Unsupported` type and index it with the `Gist` index type.

We don't use an explicit many-to-many relationship between `Restaurant` and `Cuisine` but an implicit one.

> [Many-to-many relations](https://www.prisma.io/docs/orm/prisma-schema/data-model/relations/many-to-many-relations)


If the containers are up and running (after `docker compose up -d`), we can create the database schema and the migrations with the following command:

```bash
alias @prisma="docker compose exec apollo-server npx prisma"

@prisma migrate dev --name init
```

The first command creates an alias to execute `npx` in the `apollo-server` container. 
The second command does two things:
This command does two things:
- It creates a new SQL migration file for this migration 
- It runs the SQL migration file against the database

Prisma Studio can be opened with the following command:

```bash
@prisma studio
```