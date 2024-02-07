# 02 - Types and resolvers

> 💡 Despite minor differences, the following steps follow the [Get started with Apollo Server](https://www.apollographql.com/docs/apollo-server/getting-started) guide.

We'll set up Apollo Server with TypeScript in `src/types.ts`.

## 1. Defining our GraphQL schema

Before we start the Apollo Server, we need to define the GraphQL schema. 
This schema will be required in the configuration object used to instantiate the Apollo Server.

<details>
<summary><code>src/types.ts</code></summary>

```typescript
// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your dataset.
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

## 2. Starting the Apollo Server

Now that we have defined the GraphQL schema, we can start the Apollo Server.

<details>
<summary><code>src/types.ts</code></summary>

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
<summary><code>src/types.ts</code></summary>

```typescript
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your dataset.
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

```grapql
query Query {
  hello
}
```

This query will return:

```json
{
  "data": {
    "hello": "Hello world!"
  }
}
```

Explanations:
- The `resolvers` variable is an object that contains the resolver functions for the GraphQL schema. It tells the server how to fetch the data associated with a particular type (here, the `Query` type for `hello`).
- The `hello` resolver returns a "Hello World!" message.
- The `resolvers` object is passed to the `ApolloServer` constructor.
We also note that the `people` query is still available in the playground and still returns `null`.

⚡ The idea is simple, our GraphQL schema (`typeDefs`) defines the shape of our data. The `resolvers` tell the server how to fetch the data associated with a particular type.

## 4. Adding a data source

### 4.1 Creating a data source

Now that we have a GraphQL schema and a resolver, we can add a data source.
We'll use a simple array of people.

In order to avoid to put too much code in the `src/index.ts` file, we'll create a `src/dataset` folder at the root of the project. 
This folder will contain some of the data sources and the types definition (with TypeScript) associated to our data sources.

<details>
<summary><code>src/dataset/types.ts</code></summary>

```typescript
type Person = {
  id: number;
  name: string;
  partner: number; // ID of the person's partner
};

export { Person };
```

</details>

The type definition, with TypeScript, is not the same as the type definition in the GraphQL schema (and doesn't have to be). Here, for example, we can see that a person has a `partner` field which is a number (the ID of the person's partner), while in the GraphQL schema, the `partner` field is of type `Person`, resolving directly to the person's partner (and not to the ID of the person's partner).

<details>
<summary><code>src/dataset/people.ts</code></summary>

```typescript
const people: Person[] = [
  {
    id: 1,
    name: "John Doe",
    partner: 2,
  },
  {
    id: 2,
    name: "Jane Doe",
    partner: 1,
  },
];

export default people;
```

</details>

### 4.2 Adding and resolving the data source

Now that we have a data source, we can add it to the resolver of the `people` query.
<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)

import { Person } from "./dataset/types";
import people from "./dataset/people";

// (...)

const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people
  }
};

// (...)
```

</details>

The `people` query is now available in the playground and returns the array of people. 

```graphql
query People {
  people {
    id
    name
  }
}
```

This query will return:

```json
{
  "data": {
    "people": [
      {
        "id": 1,
        "name": "John Doe"
      },
      {
        "id": 2,
        "name": "Jane Doe"
      }
    ]
  }
}
```

It is possible to select only one field of the `Person` type, for example `name`. That's one of the best advantage of using GraphQL: it allows us to select only the fields we need.

#### Default Resolver Logic

How GraphQL is able to resolve the fields `id` and `name` of each `Person` in the `people` query without a resolver for each of these fields?

The answer is simple: GraphQL has a default resolver logic.

For example, a `Person` has a `name` field. The default resolver logic will look for a `name` field in the `Person` type definition. If it finds one of the same data type, it will return the value of this field.

We'll notice that the `partner` field is not available in the playground. It is normal, we haven't defined a resolver for this field yet and the data type does not match the type definition in the GraphQL schema: the `partner` field is of type `Person` in the GraphQL schema, and of type `number` in the data source.

GraphQL is a strongly typed language. It means that we can't return a value that does not match the type definition. For example, we couldn't return a string for the `people` query because the `people` query is of type `Person[]`.


> 💡 The following explanations are taken from the [Writing query resolvers](https://www.apollographql.com/tutorials/fullstack-quickstart/04-writing-query-resolvers) section of the Apollo GraphQL documentation.

![Default Resolver Logic](../assets/default-resolver-logic.png)

As we can see, if we want to resolve the `partner` field, we need to define a resolver (using a function) for the `partner` field in the `Person` type.

### 4.3 Resolving a specific person with the `id` argument

Before trying to resolve the `partner` field, let's try to resolve a specific person with the `id` argument. In some cases, we may want to get a specific person instead of all the people.

A resolver function receives four arguments:
- `parent`: The return value of the resolver for this field's parent (which is the previous resolver in the resolver chain).
For example, if we intend to resolve the `partner` field, the `parent` argument will be the `Person` object returned by the resolver of the `people` query.
- `args`: An object that contains all GraphQL arguments provided for this field.
- `context`: An object shared by all resolvers in a GraphQL operation. We'll use it later to pass the data sources to the resolvers.
- `info`: Information about the execution state of the operation which should only be used in advanced cases.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)
// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your dataset.
const typeDefs = `#graphql
# Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

# This "Person" type defines the queryable fields for every person in our dataset source.
type Person {
    id: Int!
    name: String!
    partner: Person!
}

# The "Query" type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "people" query returns an array of zero or more Person (defined above).
type Query {
    hello: String!
    people: [Person],
    person(id: Int!): Person
}
`;

const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people,
    person: (parent: any, args: any, context: any, info: any): Person | undefined =>
      people.find((person) => person.id === args.id),
  },
};
// (...)
```

</details>

Explanations:
- The `person` query is added to the `Query` type in the GraphQL schema. It takes an `id` argument of type `Int!` (required integer).
- The `person` resolver takes the `id` argument and returns the person with the corresponding `id` (or `undefined` if no person is found). 

The `parent`, `context` and `info` arguments are not used in this resolver. We'll use them later. Therefore, we could simplify the resolver by removing these arguments.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)
const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people,
    person: (_: any, { id }: { id: number }): Person | undefined =>
      people.find((person) => person.id === id),
  },
};
// (...)
```

</details>

We can, now, get a specific person by providing an `id` argument to the `person` query.

```graphql
query Person {
  person(id: 1) {
    id
    name
  }
}
```

#### (Alternative) Named arguments

The playground provided by Apollo Server allows us to provide named arguments to a query.
It is possible in the Operation tab to provide a `$personId` variable and to use it in the query.

```graphql
query Person($personId: Int!) {
  person(id: $personId) {
    id
    name
  }
}
```

In the variable tab, below, we can provide a value for the `$personId` variable.

```json
{
  "personId": 1
}
```

### 4.4 Resolve the `partner` field

Now that we can resolve a specific person with the `id` argument, we can resolve the `partner` field.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)
const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people,
    person: (_: any, { id }: { id: number }): Person | undefined =>
      people.find((person) => person.id === id),
  },
  Person: {
    partner: (parent: Person): Person | undefined =>
      people.find((person) => person.id === parent.partner),
  },
};
// (...)
```

</details>

Explanations:
- The `partner` resolver is added to the `Person` type in the GraphQL schema (and not the `Query` type). It takes the `parent` argument (the `Person` object returned by the resolver of the `people` query) and returns the person with the corresponding `id` (or `undefined` if no person is found).

```graphql
query Person {
  person(id: 1) {
    id
    name
    partner {
      name
    }
  }
}
```

This query will return:

```json
{
  "data": {
    "person": {
      "id": 1,
      "name": "John Doe",
      "partner": {
        "name": "Jane Doe"
      }
    }
  }
}
```

#### Nested resolutions

A partner has a partner who has a partner who has a partner, etc...  
We can also resolve the `partner` field of the `partner` field.

```graphql
query People {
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

This query will return:

```json
{
  "data": {
    "people": [
      {
        "name": "John Doe",
        "partner": {
          "name": "Jane Doe",
          "partner": {
            "name": "John Doe",
            "partner": {
              "name": "Jane Doe",
              "partner": {
                "name": "John Doe",
                "partner": {
                  "name": "Jane Doe"
                }
              }
            }
          }
        }
      },
      {
        "name": "Jane Doe",
        "partner": {
          "name": "John Doe",
          "partner": {
            "name": "Jane Doe",
            "partner": {
              "name": "John Doe",
              "partner": {
                "name": "Jane Doe",
                "partner": {
                  "name": "John Doe"
                }
              }
            }
          }
        }
      }
    ]
  }
}
```

### 4.5 Adding logic to the resolver

We can add logic to the resolver. For example, we can add a `birthdate` property to the `Person` type in order to calculate the age of the person.

<details>
<summary><code>src/dataset/people.ts</code></summary>

```typescript
import { Person } from "./types";

const people: Person[] = [
  {
    id: 1,
    name: "John Doe",
    birthdate: new Date("09/10/1988"),
    partner: 2,
  },
  {
    id: 2,
    name: "Jane Doe",
    birthdate: new Date("02/15/1991"),
    partner: 1,
  },
];

export default people;
```

</details>

We also have to add the `birthdate` field to the `Person` type in the type definition in `src/dataset/types.ts`.

<details>
<summary><code>src/dataset/types.ts</code></summary>

```typescript
type Person = {
  id: number;
  name: string;
  birthdate: Date;
  partner: number; // ID of the person's partner
};

export { Person };
```

</details>

Now, we can add the `age` field to the `Person` type in the GraphQL schema.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)
// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your dataset.
const typeDefs = `#graphql
# Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

# This "Person" type defines the queryable fields for every person in our dataset source.
type Person {
    id: Int!
    name: String!
    age: Int!
    partner: Person!
}

# The "Query" type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "people" query returns an array of zero or more Person (defined above).
type Query {
    hello: String!
    people: [Person],
    person(id: Int!): Person
}
`;
// (...)
```

</details>

We can now add the `age` resolver to the `Person` type.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)

const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people,
    person: (_: any, { id }: { id: number }): Person | undefined =>
      people.find((person) => person.id === id),
  },
  Person: {
    partner: (parent: Person): Person | undefined =>
      people.find((person) => person.id === parent.partner),
    age: ({ birthdate }: { birthdate: Date }): number => {
      const gap: number = Date.now() - birthdate.getTime(); // Difference in milliseconds between the two dates
      const date: Date = new Date(gap); // Convert the difference to a date
      return Math.abs(date.getUTCFullYear() - 1970); // Get the difference in years from the date and 1970 (which is when Unix time began)
    }
  },
};
// (...)
```

There are many ways to calculate the age from a birthdate (some more accurate that others). This is just one of them.

Example:

```typescript
Math.floor((new Date().getTime() - new Date(birthdate).getTime()) / 31557600000)
// 31557600000 = 1000 milliseconds * 60 seconds * 60 minutes * 24 hours * 365.25 days
```

</details>

---

We know how to use Apollo Server (with TypeScript) with a simple array of people. In the next section, we'll see how to use Apollo Server with a database, using Prisma, in a more realistic use case.
