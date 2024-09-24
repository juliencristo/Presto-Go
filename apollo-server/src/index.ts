import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { City, Cuisine, Manager, Restaurant } from "@prisma/client";
import { RESTDataSource } from "@apollo/datasource-rest";

import typeDefs from "./schemas";
import resolvers from "./resolvers";
import WeatherAPI from "./datasources/WeatherAPI";
import DataSource from "./datasources/DataSource.interface";
import PersonDataSource from "./datasources/PersonDataSource";
import prisma from "../prisma/client";
import PrismaDataSource, { DSType } from "./datasources/PrimaDataSource";

export interface Context {
  sources: {
    rest: {
      weather: RESTDataSource;
    };
    database: {
      [key: string]: DataSource;
    };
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
      sources: {
        rest: {
          weather: new WeatherAPI({ cache }),
        },
        database: {
          person: new PersonDataSource(),
          restaurant: new PrismaDataSource<Restaurant>(DSType.Restaurant),
          city: new PrismaDataSource<City>(DSType.City),
          manager: new PrismaDataSource<Manager>(DSType.Manager),
          cuisine: new PrismaDataSource<Cuisine>(DSType.Cuisine),
        },
      },
    };
  },
});

console.log(`🚀  Server ready at: ${url}`);
