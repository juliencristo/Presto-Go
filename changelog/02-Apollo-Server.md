# 02 - Apollo Server

> 💡 Despite minor differences, the following steps follow the [Get started with Apollo Server](https://www.apollographql.com/docs/apollo-server/getting-started) guide.

We'll set up Apollo Server with TypeScript in `src/index.ts`.

## 1. Define your GraphQL schema

Before we start the Apollo Server, we need to define the GraphQL schema. 
This schema will be required in the configuration object used to instantiate the Apollo Server.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your data.
const typeDefs = `#graphql
# Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

# This "Person" type defines the queryable fields for every person in our data source.
type Person {
    id: Int!
    name: String!
    partner: Person!
}

# The "Query" type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "people" query returns an array of zero or more Person (defined above).
type Query {
    people: [Person]
}
`;
```

</details>

Explanations:
- The `typeDefs` variable is a string that contains the GraphQL schema.
- The `#graphql` comment is used by the [`graphql-tag`](https://www.npmjs.com/package/graphql-tag) package to parse the GraphQL schema.
- The `Person` type defines the queryable fields for every person in our data source. We note that the `partner` field is of type `Person`. This is a recursive type. It means that a person can have a partner which is also a person.
- The `Query` type is special: it lists all the available queries that clients can execute, along with the return type for each. In this case, the `people` query returns an array of zero or more person (defined above as `Person`).

## 2. Start the Apollo Server

Now that we have defined the GraphQL schema, we can start the Apollo Server.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// (...)

// The ApolloServer constructor requires two parameters: your schema definition and your set of resolvers.
// For now, we'll just use the schema definition.
const server = new ApolloServer({
  typeDefs
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. Creates an Express app
//  2. Installs your ApolloServer instance as middleware
//  3. Prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
  listen: { port: 4005 },
});

console.log(`🚀  Server ready at: ${url}`);
```

</details>

Explanations:
- The `ApolloServer` constructor requires two parameters: your schema definition and your set of resolvers. For now, we'll just use the schema definition.
- The `startStandaloneServer` function creates an Express app, installs your ApolloServer instance as middleware, and prepares your app to handle incoming requests.

Our application should start on port 4005 (as defined in our Docker Compose file).

By visiting [http://localhost:4005](http://localhost:4005), we should see a playground provided by Apollo Server. For now, we can't do much with it because we haven't defined any resolvers, and we haven't connected any data sources.

For now, the `people` query available in the playground, with the different field associated with a `Person`. It returns `null`.

## 3. Hello World!

Before adding a data source, let's add a schema and resolver to the `Query` type to return a "Hello World!" message.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your data.
const typeDefs = `#graphql
# Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

# This "Person" type defines the queryable fields for every person in our data source.
type Person {
    id: Int!
    name: String!
    partner: Person!
}

# The "Query" type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "people" query returns an array of zero or more Person (defined above).
type Query {
    hello: String!
    people: [Person]
}
`;

const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. Creates an Express app
//  2. Installs your ApolloServer instance as middleware
//  3. Prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
  listen: { port: 4005 },
});

console.log(`🚀  Server ready at: ${url}`);
```

</details>

A new query is now available in the playground: `hello`. It was added to the `Query` type in the GraphQL schema. It returns a "Hello World!" message.

Explanations:
- The `resolvers` variable is an object that contains the resolver functions for the GraphQL schema. It tells the server how to fetch the data associated with a particular type (here, the `Query` type for `hello`).
- The `hello` resolver returns a "Hello World!" message.
- The `resolvers` object is passed to the `ApolloServer` constructor.
We also note that the `people` query is still available in the playground and still returns `null`.

⚡ The idea is simple, our GraphQL schema (`typeDefs`) defines the shape of our data. The `resolvers` tell the server how to fetch the data associated with a particular type.
