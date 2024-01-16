import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import typeDefs from "./schemas";
import resolvers from "./resolvers";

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