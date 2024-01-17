# 05 - Resolvers and context

> ⚠️ In this walkthrough, we often use destructuring to extract field from arguments (especially from the `parent` object and the `context`). This is not mandatory, so if it is confusing, it is recommended to not use it and to use the full object instead.

> [Destructuring assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)

## 0. (Optional) Adding the TypeScript types

We could add the TypeScript types corresponding to the GraphQL schema. This would allow us to have a better type checking and to have a better auto-completion in our IDE. We'll not do it here to focus on the GraphQL part.

## 1. Resolvers [#1]

> [Resolvers](https://www.apollographql.com/docs/apollo-server/data/resolvers)

We've already seen how to write resolvers. We'll now do it again, in a more structured way, among different files.

### 1.1. Resolving the `Query` type

We have already created a `src/resolvers` folder with a `Query.ts` file. This file contains the `Query` type resolvers, but they are not yet implemented.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { GraphQLError } from "graphql/error";

import { Person } from "../dataset/types";
import people from "../dataset/people";


export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...import { GraphQLError } from "graphql/error";
  // It must match the name of the queries in the schema.
  restaurants: () => { throw new GraphQLError("Not implemented"); },
  managers: () => { throw new GraphQLError("Not implemented"); },
  cities: () => { throw new GraphQLError("Not implemented"); },
  cuisines: () => { throw new GraphQLError("Not implemented"); }
};
```

</details>

We'll add a basic implementation of each resolver.

> Note: We created a `prisma/clients.ts` file containing the `PrismaClient` instance. This allows us to import it in the resolvers without having to create a new instance each time.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import prisma from "../../prisma/client";
import { PrismaPromise } from "@prisma/client";

import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (): PrismaPromise<any> => prisma.restaurant.findMany(),
  managers: (): PrismaPromise<any>  => prisma.manager.findMany(),
  cities: (): PrismaPromise<any>  => prisma.city.findMany(),
  cuisines: (): PrismaPromise<any>  => prisma.cuisine.findMany(),
};
```

</details>

We note that we don't need to add `await` before the Prisma methods (which return a promise). This is because GraphQL handles the asynchronous calls for us.

We are now able to retrieve the data from the database, but we are not yet able to get the data from the relations.

```graphql
query Restaurants {
  restaurants {
    id
    name
  }
}
```

While this query will work, the following one will not:

```graphql
query Restaurants {
  restaurants {
    id
    name
    city {
      name
    }
  }
}
```

`Cannot return null for non-nullable field Restaurant.city.`

We got the list of restaurants without loading the relations. We could use the `include` option of Prisma to load the relations, but it would be inefficient to load all the relations for all the restaurants each time, even if we don't need them.

```typescript
// (...)
restaurants: () => prisma.restaurant.findMany({
  include: {
    city: true,
    cuisines: true,
    manager: true
  }
})
// (...)
```

### 1.2. Resolving the `Restaurant` relations

We'll now add the relations to the `Restaurant` type.

First, we'll create a `Restaurant.ts` file in the `src/resolvers/types` folder.

> ⚠️ It is important to not forget to import this file to the `src/resolvers/index.ts` file and export it.

Our restaurants have 3 relations: `city`, `cuisines` and `manager`. We'll add the resolvers for each of them.

#### 1.2.1. Resolving the `city` and `manager` relation from a `Restaurant`

<details>
<summary><code>src/resolvers/types/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import prisma from "../../../prisma/client";

export default {
  city: ({cityId}: { cityId: number }): PrismaPromise<any> =>
    prisma.city.findUnique({
      where: {
        id: cityId
      }
    })
  // (...)
};
```

</details>

Here, we use the parent object to get the `cityId` and we use it to retrieve the city from the database. We can do the same for the `manager` relation.

#### 1.2.2. Resolving the `cuisines` relation from a `Restaurant`

The `cuisines` relation is a bit different. It is a many-to-many relation, so we can't get the `cuisines` from the `Restaurant` object. We'll have to use the `findMany` method of Prisma to get the cuisines, using a `where` clause with a filter.

<details>
<summary>Not efficient: <code>src/resolvers/types/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import prisma from "../../../prisma/client";

export default {
  // (...)
  cuisines: ({id}: { id: number }): PrismaPromise<any> =>
    prisma.cuisine.findMany({
      where: {
        restaurants: {
          some: {id}
        }
      }
    })
};

```

</details>

We use the `parent` object to get the `id` of the restaurant, and we use it to filter the cuisines with the `where` clause and the `restaurants` relation with the `some` filter.

While it works, the query is not efficient. It will go over all the cuisines and check if the restaurant is in the `restaurants` relation. And it will repeat that for each restaurant.

We can do better by using the `include` option of Prisma or using the fluent API, by getting the restaurant directly using its `id` and then getting the `cuisines` relation.

> [Fluent API](https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries?query=some&page=1#fluent-api)

<details>
<summary>More efficient: <code>src/resolvers/types/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import prisma from "../../../prisma/client";

export default {
  // (...)
  cuisines: ({id}: { id: number }): PrismaPromise<any> =>
    prisma.restaurant.findUnique({
      where: {
        id
      }
    }).cuisines()
};

```

</details>

This way, it would load the current restaurant from the database and then get the `cuisines` relation.

Another advantage is that the queries are automatically batched by the Prisma data loader and this avoid to send multiple queries at once.

## 2. Using the `context` to get the `PrismaClient` instance

Before writing the other resolvers, we'll refactor the existing ones to use the `context` instead of importing the `PrismaClient` instance directly in each file.

> [Context and contextValue](https://www.apollographql.com/docs/apollo-server/data/context/)

Providing a context allows us to share information and request details throughout the server. As we already explain, a resolver get 4 arguments: `parent`, `args`, `context` and `info`. We'll use the `context` to get the `PrismaClient` instance.

To add the context, we'll create a dedicated interface in the `src/index.ts` file, which is the entry point of our server.

```typescript
interface Context {
  prisma: PrismaClient;
}
```

Then we'll add the `context` to the `ApolloServer` constructor.

```typescript
const server = new ApolloServer<Context>({
  typeDefs,
  resolvers
});
```

Finally, we'll add the `context` to the `startStandAloneServer` function.

```typescript
const {url} = await startStandaloneServer(server, {
  listen: {port: 4005},
  context: async () => {
    return {prisma};
  }
});
```

As we can see, the context is an asynchronous function. This allows us to do some asynchronous operations before returning the context.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { PrismaClient } from "@prisma/client";

import prisma from "../prisma/client";

import typeDefs from "./schemas";
import resolvers from "./resolvers";


interface Context {
  prisma: PrismaClient;
}

const server = new ApolloServer<Context>({
  typeDefs,
  resolvers
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. Creates an Express app
//  2. Installs your ApolloServer instance as middleware
//  3. Prepares your app to handle incoming requests
const {url} = await startStandaloneServer(server, {
  listen: {port: 4005},
  context: async () => {
    return {prisma};
  }
});

console.log(`🚀  Server ready at: ${url}`);
```
</details>

## 3. Resolvers [#2]

### 3.1. Using the `context` in the resolvers

We'll go back to our `src/resolvers` folder and use the `context` to get the `PrismaClient` instance in the existing files.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_:any, __: any, { prisma }): PrismaPromise<any> => prisma.restaurant.findMany(),
  managers: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.manager.findMany(),
  cities: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.city.findMany(),
  cuisines: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.cuisine.findMany(),
};
```

</details>


<details>
<summary><code>src/resolvers/types/Restaurant.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
  city: ({cityId}: { cityId: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.city.findUnique({
      where: {
        id: cityId
      }
    }),
  manager: ({managerId}: { managerId: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.manager.findUnique({
      where: {
        id: managerId
      }
    }),
  cuisines: ({id}: { id: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.restaurant.findUnique({
      where: {id}
    }).cuisines()
};
```

</details>

### 3.2. Resolving the `City` relations

As we did for the `Restaurant` type, we'll create a `City.ts` file in the `src/resolvers/types` folder.

> ⚠️ It is important to not forget to import this file to the `src/resolvers/index.ts` file and export it.


<details>
<summary><code>src/resolvers/types/City.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

export default {
  restaurants: ({ id }: { id: number }, _: any, { prisma }): PrismaPromise<any> =>
    prisma.city.findUnique({
      where: { id }
    }).restaurants()
  /* This is an alternative way to write the resolver:
    prisma.restaurants.findMany({
      where: {
        cityId: id
      }
    }),
   */
};
```

</details>

Now, we should be able to get the restaurants from the cities.

```graphql
query Cities {
  cities {
    name
    restaurants {
      name
    }
  }
}
```

Alas, the following request still doesn't work:

```graphql
query Cities {
  cities {
    name
    coordinates {
      latitude
      longitude
    }
  }
}
```

`Cannot return null for non-nullable field City.coordinates.`

`Coordinates` is defined as a type in the schema, so we need to add a resolver for it.

Here, we can access the `latitude` and `longitude` fields directly from the `parent` object (which is a `City`), so we don't need to use the `PrismaClient` instance.

<details>
<summary><code>src/resolvers/types/City.ts</code></summary>

```typescript
// (...)

export default {
  // (...)
  coordinates: ({latitude, longitude}: { latitude: number, longitude: number }): {
    latitude: number;
    longitude: number
  } => ({latitude, longitude})
};

```

</details>

We simply return an object with the `latitude` and `longitude` fields, as defined in the `Coordinates` type.

### 3.3. Resolving the `Manager` and `Cuisine` relations

We'll not go through the process of writing the resolvers for the `Manager` and `Cuisine` relations, as it is very similar to what we did for the `Restaurant` and `City` types.

> 💭 Writing these resolvers would be part of the challenge for Day 02.


## 4 Querying and resolving with arguments

### 4.1 Querying with the unique identifier

We've already seen how to query data with arguments with the person query.

We'll do the same to query a restaurant or a city by its `id`.

First, let's add the queries to the `Query` type in the `src/schemas/Query.ts` file.

<details>
<summary><code>src/schemas/Query.ts</code></summary>

```graphql
type Query {
    hello: String!
    people: [Person],
    person(id: Int!): Person
    restaurants: [Restaurant!]!
    restaurant(id: Int!): Restaurant
    managers: [Manager!]!
    cities: [City!]!
    city(id: Int!): City
    cuisines: [Cuisine!]!,
}
```

</details>

Then, we'll add the resolvers to the `src/resolvers/Query.ts` file.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_:any, __: any, { prisma }): PrismaPromise<any> => prisma.restaurant.findMany(),
  restaurant: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.restaurant.findUnique({
    where: {id}
  }),
  managers: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.manager.findMany(),
  cities: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.city.findMany(),
  city: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.city.findUnique({
    where: {id}
  }),
  cuisines: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.cuisine.findMany(),
};
```

</details>

We use destructuring to get the `id` from the `args` object passed to the resolver.

### 4.2 Filtering the results

When we get the restaurants or cities, we actually get all of them. It would be nice to be able to filter them.

We'll add a `where` argument to the `restaurants` and `cities` queries.

<details>
<summary><code>src/schemas/Query.ts</code></summary>

```graphql
type Query {
    hello: String!
    people: [Person],
    person(id: Int!): Person
    restaurants(where: RestaurantWhereInput): [Restaurant!]!
    restaurant(id: Int!): Restaurant
    managers: [Manager!]!
    cities(where: CityWhereInput): [City!]!
    city(id: Int!): City
    cuisines: [Cuisine!]!,
}
```

</details>

Here, we use two new types: `RestaurantWhereInput` and `CityWhereInput`. We'll add them to the respective type definition files for `Restaurant` and `City`.

<details>
<summary><code>src/schemas/types/Restaurant.graphql</code></summary>

```graphql
# (...)

input RestaurantWhereInput {
    id: Int
    name: String
    description: String
    terrace: Boolean
    address: String
    cityId: Int
    managerId: Int
}
```

</details>

<details>
<summary><code>src/schemas/types/City.graphql</code></summary>

```graphql
# (...)

input CityWhereInput {
    id: Int
    name: String
    postcode: String
    latitude: Float
    longitude: Float
}
```

</details>

We can now use the `where` argument in the resolvers.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { PrismaPromise } from "@prisma/client";

import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_:any, { where }: any, { prisma }): PrismaPromise<any> => prisma.restaurant.findMany({ where }),
  restaurant: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.restaurant.findUnique({
    where: {id}
  }),
  managers: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.manager.findMany(),
  cities: (_:any,  { where }: any, { prisma }): PrismaPromise<any>  => prisma.city.findMany({ where }),
  city: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.city.findUnique({
    where: {id}
  }),
  cuisines: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.cuisine.findMany(),
};
```

</details>

This allows us to filter the results. For example, if we want to retrieve all the restaurants with a terrace, in the city with the id `1`, we can do the following:

```graphql
query Restaurants($where: RestaurantWhereInput) {
    restaurants(where: $where) {
        id
        name
        description
    }
}
```

```json
{
  "where": {
    "terrace": true,
    "cityId": 1
  }
}
```

That's a simple use, but we could tweak our inputs and add some logic, to use the name of a city instead (or part of it), according to how we want to filter the results. The idea here is that we use the `where` clause from Prisma to filter the results. Therefore, the syntax must match the one from Prisma.

> [Filtering and Sorting](https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting)

The `where` here expect the data to be formatted as the input type defined in the schema. If we would like to do more complex filtering, we would have to modify the input type and the logic in the resolver accordingly. 

For example, if we would like to get all the restaurant with a name ending with the letter `a`, we could do the following:

<details>
<summary><code>src/schemas/types/Restaurant.graphql</code></summary>

```graphql
# (...)

input RestaurantNameFilter {
    contains: String
    startsWith: String
    endsWith: String
    equals: String
}


input RestaurantWhereInput {
    id: Int
    name: RestaurantNameFilter
    description: String
    terrace: Boolean
    address: String
    cityId: Int
    managerId: Int
}
```

</details>

Then, we could change the arguments of the `restaurants` query to:

```json
{
  "where": {
    "name": {
      "endsWith": "a"
    }
  }
}
```

Even though, this is working, we should be careful with this kind of filtering and prefer to handle some of the logic in the resolver.

---

The `input` types are not mandatory, but they are a good practice to have a better control over the data we send to the server. We will use them, in the next section, for the mutations.