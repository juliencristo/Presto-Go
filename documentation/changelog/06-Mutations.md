# 06 - Mutations

> [Mutations](https://graphql.com/learn/mutations/)

With the mutations, we can create, update and delete data.

## 1. Create

### 1.1. Schemas

In our schema, we will add a `Mutation.graphql`file to define the mutations.

Since we only established the resolvers for the `Restaurant` and the `City` types, we will only add the `createRestaurant` and the `createCity` mutations.

<details>
<summary><code>src/schemas/Mutation.gql</code></summary>

```graphql
type Mutation {
    createRestaurant(data: NewRestaurant!): Restaurant
    createCity(data: NewCity!): City
}
```
</details>

The mutation are quite similar to the queries, but they are defined in the `Mutation` type. It returns the type of the entity it creates, and, as a query, we can select the fields we want to return (while executing the mutation).

The `data` argument is an input type, which we will define in the `src/schemas/Restaurant.gql` and `src/schemas/City.gql` files.

For now, this file is not read by the server, so we will add it to the `src/schemas/index.ts` file.

<details>
<summary><code>src/schemas/index.ts</code></summary>

```typescript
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
  },
  mutations: {
    repository: "./",
    files: ["Mutation"]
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
const mutations = read("mutations");

// Construct the combined GraphQL schema from individual parts.
export default `#graphql
${types}
${queries}
${mutations}
`;
```

</details>

Now that we can read the `Mutation.graphql` file, we will add the `NewRestaurant` and the `NewCity` input types to the `src/schemas/Restaurant.gql` and `src/schemas/City.gql` files.

When we create a restaurant, we want to define which city it belongs to and which manager is in charge of it. We also want to be able to associate the different cuisines it serves. We will do this by passing the `id` of the city and the manager, and an array of `ids` of the cuisines.

The logic will be handled in the resolvers.

<details>
<summary><code>src/schemas/Restaurant.gql</code></summary>

```graphql
# (...)

input NewRestaurant {
    name: String!
    description: String!
    terrace: Boolean!
    address: String!
    managerId: Int!
    cityId: Int!
    cuisinesIds: [Int!]
}
```

</details>

<details>
<summary><code>src/schemas/City.gql</code></summary>

```graphql
# (...)

input NewCity {
    name: String!
    postcode: String!
    latitude: Float!
    longitude: Float!
}
```

</details>

All the fields are mandatory, except for the `cuisinesIds` field for the `NewRestaurant`.

We have our schema ready, now we need to add the resolvers for the mutations.

### 1.2. Resolvers

We could add the resolvers for the `createRestaurant` and the `createCity` mutations in a `src/resolvers/Mutation.ts` to mirror the `src/schemas` folder, but we'll create a new folder `src/resolvers/mutations` to keep the mutations resolvers for each entity in a separate file. The logic can be quite dense, so it's better to keep it separated.

<details>
<summary><code>src/resolvers/mutations/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
  createRestaurant: (_: any, {data}: any, {prisma}): PrismaPromise<any> => {
    // Extract the cuisinesIds from the data object, and set the rest of the data to the restaurant object
    const {cuisinesIds, ...restaurant} = data;
    if (cuisinesIds && cuisinesIds.length) {
      // Create the cuisines object with the connect key, and map the cuisinesIds to an array of objects with the id key
      restaurant.cuisines = {connect: cuisinesIds.map((id: number) => ({id}))};
    }
    // Create the restaurant
    return prisma.restaurant.create({
      data: restaurant
    });
  }
};

```

</details>

We could add sanitization and validation logic here, but we will leave it like this for now.

We will do the same for the `createCity` mutation.

<details>
<summary><code>src/resolvers/mutations/City.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
  createCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.create({data})
};
```

</details>

In the `src/resolvers/mutations/index.ts` file, we will import and export the mutations resolvers. It is not mandatory, but it will help us to keep the code organized and centralized the imports from the `src/resolvers/index.ts` file.

<details>
<summary><code>src/resolvers/mutations/index.ts</code></summary>

```typescript
import Restaurant from './Restaurant';
import City from './City';

const { createRestaurant } = Restaurant;
const { createCity } = City;

export default {
  createRestaurant,
  createCity
};
```

</details>

<details>
<summary><code>src/resolvers/index.ts</code></summary>

```typescript
import Person from "./types/Person";
import Restaurant from "./types/Restaurant";
import City from "./types/City";

import Query from "./Query";
import Mutation from "./mutations";

export default {
  Query,
  Mutation,
  Person,
  Restaurant,
  City
};
```

</details>

We can now create new restaurants and cities using the playground.

The following request will create a new city named `O'Clock City` with the postcode `123456` and the coordinates `135` and `246`.

```graphql
mutation CreateCity($data: NewCity!) {
  createCity(data: $data) {
    id
    name
    postcode
  }
}
```

```json
{
  "data": {
    "latitude": 135,
    "longitude": 246,
    "name": "O'Clock City",
    "postcode": "123456"
  }
}
```

We will get the following response:

```json
{
  "data": {
    "createCity": {
      "id": 1,
      "name": "O'Clock City",
      "postcode": "123456"
    }
  }
}
```

If we intend to create the same city again, we'll get an error, because we can't have two cities with the same postcode.

## 2 Update

We'll do, more or less, the same for the update mutations.

### 2.1. Schemas

We will add the `updateRestaurant` and the `updateCity` mutations to the `src/schemas/Mutation.gql` file.

<details>
<summary><code>src/schemas/Mutation.gql</code></summary>

```graphql
type Mutation {
    createRestaurant(data: NewRestaurant!): Restaurant
    updateRestaurant(data: UpdatedRestaurant!): Restaurant
    createCity(data: NewCity!): City
    updateCity(data: UpdatedCity!): City
}
```

</details>

We will also add the `UpdatedRestaurant` and the `UpdatedCity` input types to the `src/schemas/Restaurant.gql` and `src/schemas/City.gql` files.

<details>
<summary><code>src/schemas/Restaurant.gql</code></summary>

```graphql
# (...)

input UpdatedRestaurant {
    id: Int!
    name: String
    description: String
    terrace: Boolean
    address: String
    managerId: Int
    cityId: Int
    cuisinesIds: [Int!]
}
```

</details>

<details>
<summary><code>src/schemas/City.gql</code></summary>

```graphql
# (...)

input UpdatedCity {
    id: Int!
    name: String
    postcode: String
    latitude: Float
    longitude: Float
}
```

</details>


It is very similar to the `NewRestaurant` and the `NewCity` input types, but the `id` field is mandatory while the other fields are optional.

### 2.2. Resolvers

We will add the resolvers for the `updateRestaurant` and the `updateCity` mutations in the `src/resolvers/mutations/Restaurant.ts` and `src/resolvers/mutations/City.ts` files.

<details>
<summary><code>src/resolvers/mutations/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
    // (...)
  updateRestaurant: (_: any, {data}: any, {prisma}): PrismaPromise<any> => {
    // Extract the cuisinesIds from the data object, and set the rest of the data to the restaurant object
    const {cuisinesIds, ...restaurant} = data;
    if (cuisinesIds && cuisinesIds.length) {
      // Create the cuisines object with the set key, and map the cuisinesIds to an array of objects with the id key
      restaurant.cuisines = {set: cuisinesIds.map((id: number) => ({id}))};
    }

    // Update the restaurant
    return prisma.restaurant.update({
      where: {id: restaurant.id},
      data: restaurant
    });
  }
};
```

</details>

<details>
<summary><code>src/resolvers/mutations/City.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
  // (...)
  updateCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.update({where: {id: data.id}, data}),
};
```

</details>

> ⚠️ It is important to not forget to import this file to the `src/resolvers/mutations/index.ts` file.

We can now update restaurants and cities using the playground.

The following request will update the restaurant of the id `5` with the name `O'Clock Food` and the description `The best place to eat and drink`. It will also change the manager to the person of the id `10`, and the cuisines to the cuisines of the ids `10`, `20` and `30`.

```graphql
mutation Mutation($data: UpdatedRestaurant!) {
  updateRestaurant(data: $data) {
    id
    name
    description
  }
}
```

```json
{
  "data": {
    "id": 5,
    "name": "O'Clock Food",
    "description": "The best place to eat and drink",
    "managerId": 10,
    "cuisinesIds": [10, 20, 30]
  }
}
```

We will get the following response:

```json
{
  "data": {
    "updateRestaurant": {
      "id": 5,
      "name": "O'Clock Food",
      "description": "The best place to eat and drink"
    }
  }
}
```

> 💡 You would probably have different identifiers in your database for each entity. If you want your mutation to work, you will have to look at your data (or query them) to use valid identifiers.

## 3 Delete

We will now attack the delete mutations.

### 3.1. Schemas

We will add the `deleteRestaurant` and the `deleteCity` mutations to the `src/schemas/Mutation.gql` file. For that, we'll just use the identifier of the entity we want to delete (`id`).

<details>
<summary><code>src/schemas/Mutation.gql</code></summary>

```graphql
type Mutation {
    createRestaurant(data: NewRestaurant!): Restaurant
    updateRestaurant(data: UpdatedRestaurant!): Restaurant
    deleteRestaurant(id: Int!): Restaurant
    createCity(data: NewCity!): City
    updateCity(data: UpdatedCity!): City
    deleteCity(id: Int!): City
}
```

</details>

Here, we only return the respective restaurant or city which has been deleted. 

### 3.2. Resolvers

We will add the resolvers for the `deleteRestaurant` and the `deleteCity` mutations in the `src/resolvers/mutations/Restaurant.ts` and `src/resolvers/mutations/City.ts` files.

<details>
<summary><code>src/resolvers/mutations/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
    // (...)
  deleteRestaurant: (_: any, {id}: {
    id: number
  }, {prisma}): PrismaPromise<any> => prisma.restaurant.delete({where: {id}})
};
```

</details>

<details>
<summary><code>src/resolvers/mutations/City.ts</code></summary>

```typescript
export default {
  // (...)
  deleteCity: (_: any, {id}: any, {prisma}) => prisma.city.delete({where: {id}})
};
```

</details>

> ⚠️ It is important to not forget to import this file to the `src/resolvers/mutations/index.ts` file.


We can now run the delete mutations using the playground.

> 💡 If you want to delete a city, you will have to delete the restaurants of this city first, because of the foreign key constraint.

The following request will delete the restaurant of the id `5` and get back the specified fields from the deleted restaurant. The existing relations will be deleted as well.

```graphql
mutation DeleteRestaurant {
  deleteRestaurant(id: 5) {
    id
    name
    description
  }
}
```