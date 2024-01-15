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