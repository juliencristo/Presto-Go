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
    networks:
      - presto-network
  postgresql:
    # Postgres image with PostGIS extension for geospatial data:
    image: postgis/postgis
    restart: always
    ports:
      - "5432:5432"
    volumes:
      - postgresql-data:/var/lib/postgresql/data
  adminer:
    image: adminer
    ports:
      - "8080:8080"
    depends_on:
      - postgresql

volumes:
  postgresql-data:
```

> 💡 The version 3.7 is used. The latest version (at the beginning of 2024) is 3.8.

</details>

We added the following services:
- `postgresql` to store the data in a PostgreSQL database using the `postgis/postgis` image. It runs on the port `5432`. A dedicated volume has been defined to persist the data.
- `adminer` to manage the data in the PostgreSQL database. It runs on the port `8080`.

We could provide a SQL script to execute when the PostgreSQL service starts, but we will use Prisma to create the database schema and the migrations.
