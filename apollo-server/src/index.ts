import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { PrismaClient } from "@prisma/client";
import { RESTDataSource } from "@apollo/datasource-rest";

import typeDefs from "./schemas";
import resolvers from "./resolvers";
import WeatherAPI from "./datasources/WeatherAPI";

interface Context {
  prisma: PrismaClient;
  sources: {
    weather: RESTDataSource;
    [key: string]: RESTDataSource | any;
  };
}

const server = new ApolloServer<Context>({
  typeDefs,
  resolvers,
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. Creates an Express app
//  2. Installs your ApolloServer instance as middleware
//  3. Prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
  listen: { port: 4005 },
  context: async () => {
    const { cache } = server;
    return {
      prisma: new PrismaClient(),
      sources: {
        weather: new WeatherAPI({ cache }),
      },
    };
  },
});

console.log(`🚀  Server ready at: ${url}`);
