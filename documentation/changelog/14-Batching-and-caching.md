# 14 - Batching and caching

> [Batching and caching](https://www.apollographql.com/docs/apollo-server/data/fetching-data/#batching-and-caching)

We've seen in the previous section that we have an issue with the N+1 problem. We can solve this issue by using a batching and caching system.

We'll use the `dataloader` package to solve the N+1 problem. This package allows us to batch and cache requests (to the database).

This package provides a memoization cache, which avoids loading the same object multiple times in a single GraphQL request (similar to one of RESTDataSource's caching layers). It also combines loads during a single event loop into a grouped request that retrieves several objects at once.

## 1. Installing of the `dataloader` package

> [GitHub: DataLoader](https://github.com/graphql/dataloader)

We can install the `dataloader` package with the following command:

```bash
npm run docker:install dataloader
```

## 2. Using the `DataLoader` class in `PersonDataSource`


### 2.1 Using the `DataLoader` class to batch and cache requests

We'll start by modifying our `PersonDataSource` to import the `DataLoader` class from the `dataloader` package.

```typescript
import DataLoader from "dataloader";
```

We already have written our code to resolve the `Person` type in the `PersonDataSource` class. In order to not modify it and to make it transparent, we'll use the same method as before in the data source but using the data loader.

Our method `getPerson` is already good as it is. We'll just make it private and rename it `findPerson` in order to have the name `getPerson` available for the method we'll use to batch and cache the requests (using the data loader), since it's the one we already use in our resolvers.

<details><summary><code>src/datasources/PersonDataSource.ts</code></summary>

```typescript
// (...)

class PersonDataSource {

  // Define a function "getPerson" which takes an id parameter.
  private findPerson(id: number): Person {

    // Log the id of the person that's being fetched.
    console.log("[PERSON] Retrieving the instance with identifier:: ", id);

    // Person object which matches the passed id.
    const person = people.find((person) => person.id === id);

    // If no person with the given id was found, the GraphQLError object will be thrown.
    if (!person) {
      throw new GraphQLError(`[PERSON] Unable to retrieve instance with identifier: ${id}`, {
        extensions: {
          code: "BAD_USER_INPUT",
          http: {
            status: 404
          }
        }
      });
    }

    // If the person is found, the person object will be returned.
    return person;
  }

  // (...)

  // Define a loaders object which contains a "loadPerson" data loader.
  private loaders = {
    loadPerson: new DataLoader((identifiers: number[]) =>
      Promise.all(identifiers.map((id: number) => this.findPerson(id))))
  }

  // Define a function "getPerson" which takes an id parameter.
  async getPerson(id: number) {
    // Return the result of the "loadPerson" data loader.
    return await this.loaders.loadPerson.load(id);
  }
}


export default PersonDataSource;
```

</details>

Let's break that down:

- We create a new property `loaders` which contains a `loadPerson` property. This property is an instance of the `DataLoader` class. We pass a function to the `DataLoader` constructor. This function takes an array of identifiers and returns a promise that resolves to an array of `Person` objects. We use the `findPerson` method to retrieve the `Person` objects.
 - We define a new method `getPerson` which takes an `id` parameter to use the `loadPerson` property of the `loaders` object. We call the `load` method of the `loadPerson` property and pass the `id` parameter to it. This method returns a promise that resolves to the `Person` object.

Each call to the `getPerson` method will use the same `loadPerson` data loader to batch and cache the requests. It will also memoize the requests, which means that if we ask for the same `Person` object multiple times in a single GraphQL request, it will only be loaded once.

<blockquote>
⚠️ We could be tempted to write the loaders that way :

```typescript
// (...)

class PersonDataSource {
  // (...)
  
  // Define a function "getPerson" which takes an id parameter.
  async getPerson(id: number) {
    // Return the result of the "loadPerson" data loader.
    return await new DataLoader((identifiers: number[]) =>
      Promise.all(identifiers.map((id: number) => this.findPerson(id)))).load(id);
  }
}


export default PersonDataSource;
```

But it would not work as expected. The `DataLoader` instance would be created each time the `getPerson` method is called, and the requests would not be batched and cached as expected with the same `DataLoader` instance.

</blockquote>

### 1.2. Retrieving nested data and analyzing the logs

We'll use the `people` query to retrieve a person and its related data. We'll use the following query we already used in the previous section:

```graphql
query Query {
  people {
    name
    partner {
      name
      partner {
        name
        partner {
          name
          partner {
            name
            partner {
              name
            }
          }
        }
      }
    }
  }
}
```

If we check at the logs, we can see if the requests are batched and cached.

```bash
prestoql-apollo-server-1  | [PERSON] Retrieving all the instances.
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
```

Only three requests are made. The first one retrieves all the instances, and the two others retrieve the instances with the identifiers 2 and 1. The results are the same as before.

## 3. Using the `DataLoader` class in `PrismaDataSource`

We'll use the same method as before to batch and cache the requests in the `PrismaDataSource` class.

First we'll rename our `getOne`, `getMany` and `getRelated` methods to `findOne`, `findMany` and `findRelated` respectively and make them private.

Then, we'll create our `loaders` object with three methods :
- `loadOne` to batch and cache the requests for a single object.
- `loadMany` to batch and cache the requests for multiple objects.
- `loadRelated` to batch and cache the requests for related objects.

Finally, we'll recreate the `getOne`, `getMany` and `getRelated` methods to use the `loadOne`, `loadMany` and `loadRelated` methods respectively.

<details><summary><code>src/datasources/PrismaDataSource.ts</code></summary>

```typescript
import { GraphQLError } from "graphql/error";
import DataLoader from "dataloader";

import prisma from "../../prisma/client";

class PrismaDataSource {
  // (...)

  private loaders = {
    loadOne: new DataLoader((identifiers: number[]) =>
      Promise.all(identifiers.map((id: number) => this.findOne(id)))),
    loadMany: new DataLoader((wheres: any[]) =>
      Promise.all(wheres.map(where => this.findMany(where))), {cacheKeyFn: JSON.stringify}),
    loadRelated: new DataLoader((options: any[]) =>
      Promise.all(options.map(option => this.findRelated(option.id, option.relation))), {cacheKeyFn: JSON.stringify})
  };

  async getOne(id: number) {
    return await this.loaders.loadOne.load(id);
  }

  async getMany(where: any) {
    return await this.loaders.loadMany.load(where || {});
  }

  async getRelated(id: number, relation: string) {
    return await this.loaders.loadRelated.load({id, relation});
  }

  private findOne(id: number) {
    // (...)
  }

  private findMany(where?: any) {
    // (...)
  }

  private findRelated(id: number, relation: string) {
    // (...)
  }
}

// (...)

export default PrismaDataSource;

```
</details>
 
We defined the `cacheKeyFn` option for the `loadMany` and `loadRelated` data loaders. This option allows us to use the `JSON.stringify` function to serialize the `where` and the arguments passed to the `getRelated` method. This way, the data loader will be able to compare the keys, for a new request, and use the existing batched and cached requests if the keys are the same.

Here we also check if the `where` parameter is provided in the `getMany` method. If it is not we pass an empty object to the `loadMany` method since the `load` method of the `DataLoader` class does not accept `undefined` or `null` as a parameter.

<blockquote>
⚠️ We could be tempted to write the loaders that way, by passing directly the callback without invoking them manually :

```typescript
// (...)

class PrismaDataSource {
  // (...)

  private loaders = {
    loadOne: new DataLoader((identifiers: number[]) =>
      Promise.all(identifiers.map(this.findOne))),
    loadMany: new DataLoader((wheres: any[]) =>
      Promise.all(wheres.map(this.findMany)), {cacheKeyFn: JSON.stringify})
    // (...)
  };
  
  // (...)
}
```

But it could not work as expected. The `this` keyword would not be bound to the `PrismaDataSource` instance, and the methods would not be able to access the `findOne` and `findMany` methods. The `findOne` and `findMany` methods would have to be written as arrow functions to work as expected, or the `this` keyword would have to be bound to the `PrismaDataSource` instance using the `bind` method.

</blockquote>