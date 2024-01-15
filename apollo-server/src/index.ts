import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { Person } from "./dataset/types";
import people from "./dataset/people";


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

const resolvers = {
  Query: {
    hello: (): string => "Hello world!",
    people: (): Person[] => people,
    person: (_: any, {id}: { id: number }): Person | undefined =>
      people.find((person) => person.id === id)
  },
  Person: {
    partner: (parent: Person): Person | undefined =>
      people.find((person) => person.id === parent.partner),
    age: ({birthdate}: { birthdate: Date }): number =>
      Math.floor((new Date().getTime() - new Date(birthdate).getTime()) / 31557600000)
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
const {url} = await startStandaloneServer(server, {
  listen: {port: 4005}
});

console.log(`🚀  Server ready at: ${url}`);