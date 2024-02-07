# 04 - Challenge #01 - Correction

## 1. Entity Relationship Diagram

The relationships between the entities are the following:
- A `Manager` manages zero or more `Restaurant`s.
- A `Restaurant` is managed by one `Manager`.
- A `Restaurant` is located in one `City`.
- A `City` has zero or more `Restaurant`s.
- A `Restaurant` has zero or more `Cuisine`s associated with it.
- A `Cuisine` is associated with zero or more `Restaurant`s.

> 💡 We suppose that a manager can register to the application without having registered a restaurant yet.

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

Restaurant }o--|| City
Restaurant }o--o{ Cuisine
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
  latitude    Float
  longitude   Float
  restaurants Restaurant[]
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
  firstname   String
  lastname    String
  restaurants Restaurant[]
}

model Restaurant {
  id          Int       @id @default(autoincrement())
  name        String
  description String
  terrace     Boolean   @default(false)
  address     String
  managerId   Int
  manager     Manager   @relation(fields: [managerId], references: [id])
  cityId      Int
  city        City      @relation(fields: [cityId], references: [id])
  cuisines    Cuisine[]
}
```

</details>

In order to be able to use the geographic data type `geometry(Point, 4326)`, we could define it as a `Unsupported` type and index it with the `Gist` index type. 
Alas, this solution can cause issues. We'll use the `Float` type instead with the latitude and longitude.

> 💡 Despite using the `Float` type, we keep using the `postgis/postgis` image to be able to use the `geometry(Point, 4326)` type in future evolutions.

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

## 4. Seeding

We'll use Prisma Migrate to seed the database and Faker to generate fake data.

First, we'll install the Prisma Client and the Faker library:

```bash
@npm install @prisma/client
@npm install @faker-js/faker --save-dev
```

These commands consider that the alias for `npm` was defined before:

```bash
alias @npm="docker compose exec apollo-server npm"
```

Then, we'll create a `seed.ts` file in the `prisma` folder.

<details>
<summary><code>prisma/seed.ts</code></summary>

```ts
import { PrismaClient } from "@prisma/client";
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  // Empty the database
  await prisma.restaurant.deleteMany();
  await prisma.manager.deleteMany();
  await prisma.city.deleteMany();
  await prisma.cuisine.deleteMany();


  // Generate 40 managers
  await prisma.manager.createMany({
    data: Array.from({length: 40}).map(() => ({
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
    }))
  });

  // Generate 50 cities
  await prisma.city.createMany({
    data: Array.from({length: 50}).map(() => ({
      name: faker.location.city(),
      postcode: faker.location.zipCode(),
      latitude: faker.location.latitude(),
      longitude: faker.location.longitude()
    })),
    skipDuplicates: true
  });

  // Generate 30 cuisines
  await prisma.cuisine.createMany({
    data: Array.from({length: 30}).map(() => ({
      label: faker.location.country()
    })),
    skipDuplicates: true
  });

  // Get the managers and cities
  const managers = await prisma.manager.findMany();
  const cities = await prisma.city.findMany();


  await prisma.restaurant.createMany({
    data: Array.from({length: 50}).map((_, index: number) => ({
      name: `${faker.company.catchPhraseAdjective()} ${faker.person.firstName()}`,
      description: faker.company.catchPhraseDescriptor(),
      address: faker.location.streetAddress(),
      terrace: faker.datatype.boolean(),
      managerId: faker.helpers.shuffle(managers)[0].id, // Pick a random manager
      cityId: faker.helpers.shuffle(cities)[0].id // Pick a random city
    }))
  });

  // Get the restaurants and cuisines
  const restaurants = await prisma.restaurant.findMany();
  const cuisines = await prisma.cuisine.findMany();

  // For each restaurant, connect 3 random cuisines
  for (const restaurant of restaurants) {
    await prisma.restaurant.update({
      where: { id: restaurant.id },
      data: {
        cuisines: {
          connect: faker.helpers.shuffle(cuisines).slice(0, 3).map((cuisine) => ({ id: cuisine.id })) // Pick 3 random cuisines
        }
      }});
  }
}

// Run the main function then disconnect Prisma Client
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
```

</details>

For each entity, we generate a certain number of fake data. 
Then, we connect the entities together.

Finally, we add a script in the `package.json` file to run the seed script:

```json
{
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

## 5. GraphQL schema

There are already some `.graphql` files which have been created in the `src/schemas.types` folder. Each file contains the type definition of an entity.

<details>
<summary><code>src/schemas/types/City.graphql</code></summary>

```graphql
type Coordinates {
    latitude: Float!
    longitude: Float!
}

type City {
    id: Int!
    name: String!
    postcode: String!
    coordinates: Coordinates!
    restaurants: [Restaurant!]
}
```

</details>
<details>
<summary><code>src/schemas/types/Cuisine.graphql</code></summary>

```graphql
type Cuisine {
    id: Int!
    label: String!
    restaurants: [Restaurant!]
}
```

</details>
<details>
<summary><code>src/schemas/types/Manager.graphql</code></summary>

```graphql
type Manager {
    id: Int!
    email: String!
    phone: String!
    firstname: String!
    lastname: String!
    restaurants: [Restaurant!]
}
```

</details>
<details>
<summary><code>src/schemas/types/Restaurant.graphql</code></summary>

```graphql
type Restaurant {
    id: Int!
    name: String!
    description: String!
    terrace: Boolean!
    address: String!
    city: City!
    manager: Manager!
    cuisines: [Cuisine!]
}
```

</details>

We use a `Coordinates` type to define the coordinates of a city. It is not necessary, but it allows us to treat the coordinates as a different entity (similar to how it was defined in the entity relationship diagram). Therefore, it will require a bit more code for the resolvers.

Actually, out `src/schemas/index.ts` file exports all the types definitions of the application from a string, despite the fact that we have separated the types definitions in different files. We'll write the code in order to read the different files.

```ts
const configuration = {
    types: {
        repository: "./types",
        files: ["City", "Cuisine", "Manager", "Restaurant", "Person"]
    },
    queries: {
        repository: "./",
        files: ["Query"]
    }
};
// (...)
```

First, we created a `configuration` object to indicate the folder where the types definitions are stored and the files to read.

> 💡 It is not necessary to do an object as such, but it allows us to easily change the folder and the files to read and also to loop over the different files.

Then, we'll create a function to read the files:


```ts
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { join, dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// (...)

// Function to read files synchronously:
function read(type: string) {
    const { repository, files } = configuration[type];
    return files.map((file: any) => readFileSync(path.join(__dirname, repository, `${file}.gql`))).join("\n");
}
```

Now, we just have to use the `read` with the desired key to read the file, then export a string concatenating all the files:

<details>
<summary><code>src/schemas/index.ts</code></summary>

```ts
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { join, dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const configuration = {
  types: {
    repository: "./types",
    files: ["City", "Cuisine", "Manager", "Restaurant", "Person"]
  },
  queries: {
    repository: "./",
    files: ["Query"]
  }
};

// Function to read files synchronously:
function read(type: string) {
  const {repository, files} = configuration[type];
  return files.map((file: any) => readFileSync(join(__dirname, repository, `${file}.graphql`))).join("\n");
}

// Schemas/types being used in the GraphQL API:
const types = read("types");
const queries = read("queries");

// Construct the combined GraphQL schema from individual parts.
export default `#graphql
${types}
${queries}
`;
```

</details>

We still use a string with the `#graphql` tag to define the schema.

---

We have defined our types and queries, but we still need to set up the resolvers. We'll see that in the next section.
