# 12 - Challenge #03 - Correction

> [Fetching data](https://www.apollographql.com/docs/apollo-server/data/fetching-data/)

## 1. Creating a core data source class

We'll create a `PrismaDataSource` class that will be the base class for all our data sources using Prisma. We'll implement it in the `src/datasources/PrismaDataSource.ts` file.

<details>
<summary><code>src/datasources/PrismaDataSource.ts</code></summary>

```typescript
import prisma from "../../prisma/client";

class PrismaDataSource {
  private model: any;

  constructor(model: string) {
    this.model = prisma[model];
  }
}
```

</details>

We'll use the `model` property to access the Prisma model we want to use, while instantiating the class. This way, we can have a generic class that can be used for any model.

## 2. Getting data

### 2.1. Getting a single record

We'll implement the `getOne` method to get a single record from the database.

<details>
<summary><code>src/datasources/PrismaDataSource.ts</code></summary>

```typescript
import { GraphQLError } from "graphql/error";

import prisma from "../../prisma/client";

class PrismaDataSource {
  // (...)

  async getOne(id: number) {
    console.log((`[${this.entity}] Retrieving the instance with identifier: ${id}`));
    try {
      return this.model.findUnique({where: {id}});
    } catch (error) {
      console.error(`[${this.entity}] Unable to retrieve instance with identifier: ${id}`);
      throwError(`[${this.entity}] Unable to retrieve instance with identifier: ${id}`);
    }
  }
}

function throwError(message: string) {
  throw new GraphQLError(message, {
    extensions: {
      code: "BAD_USER_INPUT",
      http: {
        status: 400
      }
    }
  });
}

export default PrismaDataSource;
``` 

</details>

We had some error handling to throw a `GraphQLError` if no instance is found. We also log some information in the console to help us debug.


### 2.2. Getting multiple records (and related records)

We'll implement the `getMany` method to get multiple records from the database.

<details>
<summary><code>src/datasources/PrismaDataSource.ts</code></summary>

```typescript
import { GraphQLError } from "graphql/error";

import prisma from "../../prisma/client";

class PrismaDataSource {
  // (...)

  getMany(where?: any) {
    console.log(`[${this.entity}] Retrieving instances with where clause:`);
    console.log(where || "No where clause provided");
    try {
      return this.model.findMany({where});
    } catch (error) {
      console.error(`[${this.entity}] Unable to retrieve instances with the where clause provided`);
      throwError(`[${this.entity}] Unable to retrieve instances with the where clause provided`);
    }
  }

  getRelated(id: number, relation: string) {
    console.log(`[${this.entity}] Retrieving the related instances of ${relation} from the instance with identifier: ${id}`);
    try {
      return this.model.findUnique({where: {id}})[relation]();
    } catch (error) {
      console.error(`[${this.entity}] Unable to retrieve the related instances of ${relation} from the instance with identifier: ${id}`);
      throwError(`[${this.entity}] Unable to retrieve the related instances of ${relation} from the instance with identifier: ${id}`);
    }
  }
}

// (...)
```

</details>

We added some logging to help us debug.

We also add a `getRelated` method to get the related records of a given instance for a given relation using Fluent API.

## 3. Providing the data sources to the Apollo Server

We'll provide the `PrismaDataSource` class to the `ApolloServer` instance in the `src/index.ts` file.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)

import PrismaDataSource from "./datasources/PrismaDataSource";

// (...)

interface Context {
  prisma: PrismaClient;
  sources: {
    [key: string]: PrismaDataSource | { weather: WeatherAPI };
  }
}

const server = new ApolloServer<Context>({
  typeDefs,
  resolvers
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. Creates an Express app
//  2. Installs your ApolloServer instance as middleware
//  3. Prepares your app to handle incoming requests

console.log(`🚀  Server ready at: ${url}`);
```

</details>

Now, we can use the data sources in our resolvers.

## 4. Using the data source in the resolvers

We'll use the `PrismaDataSource` class in the `src/resolvers/Query.ts` file.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_:any, { where }: any, { sources: { restaurant} }) => restaurant.getMany(where),
  restaurant: (_:any, {id}: { id: number }, { sources: { restaurant} }) => restaurant.getOne(id),
  managers: (_:any, { where }: any, { sources: { manager } }) => manager.getMany(where),
  manager: (_: any, {id}: { id: number }, { sources: { manager }}, { cacheControl }) => {
    cacheControl.setCacheHint({maxAge: 480});
    return manager.getOne(id);
  },
  cities: (_:any,  { where }: any, { sources: { city } }) => city.getMany(where),
  city: (_:any, {id}: { id: number }, { sources: { city } }) => city.getOne(id),
  cuisines: (_:any, __: any, { sources: { cuisine } }) => cuisine.getMany(),
  cuisine: (_:any, {id}: { id: number }, { sources: { cuisine } }) => cuisine.getOne(id)
};
```

</details>

We have replaced all the `prisma` calls with the data source calls, by destructuring the `sources` object (and model) from the context. We also pass the arguments to the data source methods, which handle the logic of getting the data from the database.

We can use the same in the resolvers for each entity. For example, in the `src/resolvers/Restaurant.ts` file:

<details>
<summary><code>src/resolvers/Restaurant.ts</code></summary>

```typescript
export default {
  city: ({cityId}: { cityId: number }, _: any, {sources: {city}}) =>
    city.getOne(cityId),
  manager: ({managerId}: { managerId: number }, _: any, {sources: {manager}}) =>
    manager.getOne(managerId),
  cuisines: ({id}: { id: number }, _: any, {sources: {restaurant}}) =>
    restaurant.getRelated(id, "cuisines")
};
```

</details>