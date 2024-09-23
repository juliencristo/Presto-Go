# [Cache Discovery](../../cache-discovery/README.md)

Cache Discovery is a Node.js (in JavaScript) demonstration project that aims to show how caching works. 

## Caveats

Caching, while beneficial in many ways, does have some potential downsides:
- **Stale Data**: The most significant downside of caching is the potential for serving stale or outdated data. If the data changes on the server after it has been cached, the cache will continue to serve the old data until it expires, leading to inconsistencies.
- **Cache Invalidation**: Deciding when and how to invalidate a cache can be complex. If done incorrectly, it can lead to issues such as serving stale data or unnecessary cache misses.
- **Increased Complexity:** Implementing caching can add complexity to your system, which can lead to more difficult debugging and potential for errors.
- **Memory Usage**: Caches store data in memory for faster access, which can lead to increased memory usage. This can be a concern in memory-constrained environments.
- **Cache Warming**: When a cache is cleared, it can take time to "warm up" and reach a state where it's effectively reducing load on our server. During this time, the application might be slower.

---

# 09 - Directives and server-side caching

> [Directives](https://www.apollographql.com/docs/apollo-server/schema/directives/)
> [Server-side caching](https://www.apollographql.com/docs/apollo-server/performance/caching/)


## 1.  Directives

A directive decorates part of a GraphQL schema or operation with additional configuration. Directives can be used to modify the behavior of a GraphQL execution engine. Directives are preceded by the @ character.

There are default directives that can be used in a GraphQL schema, such as `@deprecated` and `@skip`. It is also possible to create custom directives.

We'll not see in details how to create a custom directive, but we'll see how to use the built-in `@cacheControl` directive.

## 2.  Server-side caching in the schema

> [Server-side caching - In your schema (static)](https://www.apollographql.com/docs/apollo-server/performance/caching/#in-your-schema-static)

Server-side caching is a way to store the results of a query or a mutation on the server. When a query or a mutation is executed, the server checks if the result is already in the cache. If it is, the server returns the result from the cache. If it is not, the server executes the query or the mutation and stores the result in the cache.

The `@cacheControl` directive is used to control the caching behavior of a type or a field. It can be used to specify the maximum age of the result in the cache, or to specify that the result should not be cached.

### 2.1. Enabling server-side caching

Once enabled, the `@cacheControl` directive can be used in the schema definition of a field, or in the resolver of a field. We'll add the following definition to the `src/schemas/directives/CacheControl.graphql` file:

```graphql
enum CacheControlScope {
  PUBLIC
  PRIVATE
}

directive @cacheControl(
  maxAge: Int
  scope: CacheControlScope
  inheritMaxAge: Boolean
) on FIELD_DEFINITION | OBJECT | INTERFACE | UNION
```

We'll also update the `src/schemas/index.js` file to add the file in order to read it:

<details><summary><code>src/schemas/index.js</code></summary>

```typescript
// (...)

const configuration = {
  directives: {
    repository: "./directives",
    files: ["CacheControl"]
  },
  types: {
    repository: "./types",
    files: ["City", "Cuisine", "Manager", "Restaurant", "Weather", "Person"]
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

// (...)

// Schemas/types being used in the GraphQL API:
const directives = read("directives");

// (...)

// Construct the combined GraphQL schema from individual parts.
export default `#graphql
${directives}
${types}
${queries}
${mutations}
`;
```

</details>

### 2.2. Using the `@cacheControl` directive

#### 2.2.1. Using the `@cacheControl` directive in the schema definition of a type

It is possible to use the `@cacheControl` directive in the schema definition of a type in order to enable caching for all the fields of the type.

We'll add the `@cacheControl` directive to the `src/schemas/types/Restaurant.graphql` file:

```graphql
type Restaurant @cacheControl(maxAge: 240) {
    id: Int!
    name: String!
    description: String!
    terrace: Boolean!
    address: String!
    city: City!
    manager: Manager!
    cuisines: [Cuisine!]
}

# (...)
```

Caching will be enabled for the `Restaurant` type, and the result will be cached for 240 seconds.

#### 2.2.2. Using the `@cacheControl` directive in schema definition of a field

We can also use the `@cacheControl` directive in the schema definition of a field to enable caching for a specific field.

```graphql
type Restaurant @cacheControl(maxAge: 240) {
    id: Int!
    name: String!
    description: String!
    terrace: Boolean!
    address: String!
    city: City! @cacheControl(maxAge: 480)
    manager: Manager! @cacheControl(maxAge: 480)
    cuisines: [Cuisine!] @cacheControl(maxAge: 480)
}

# (...)
```

Caching will be enabled for the `Restaurant` type, and the result will be cached for 240 seconds. But the `city`, `manager` and `cuisines` fields will be cached for 480 seconds.

## 3. Server-side caching in the resolver

> [Server-side caching - In your resolvers (dynamic)](https://www.apollographql.com/docs/apollo-server/performance/caching/#in-your-resolvers-dynamic)

It is also possible to use the `info` object (which is the fourth argument of a resolver) to control the caching behavior of a field. This object contains a `cacheControl` property that can be used to control the caching behavior of a field.

We'll modify the `src/resolvers/Query.ts` file cache the result of the `manager` query for 480 seconds:

```typescript
// (...)

export default {
  // (...)
  managers: (_: any, {where}: any, {prisma}) => prisma.manager.findMany({where}),
  manager: (_: any, {id}: { id: number }, {prisma}, {cacheControl}) => {
    cacheControl.setCacheHint({maxAge: 480});
    prisma.manager.findUnique({
      where: {id}
    });
  },
  // (...)
};
```

We used the `setCacheHint` method of the `cacheControl` object to set the maximum age of the result in the cache to 480 seconds.