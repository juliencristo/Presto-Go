import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { PrismaClient } from "@prisma/client";

import {
  CityModel,
  CuisineModel,
  ManagerModel,
  RestaurantModel
} from "../prisma/models";
import prisma from "../prisma/client";
import typeDefs from "./schemas";
import resolvers from "./resolvers";
import WeatherAPI from "./datasources/WeatherAPI";
import DataSource from "./datasources/DataSource.interface";
import PersonDataSource from "./datasources/PersonDataSource";
import PrismaDataSource, { DSType } from "./datasources/PrimaDataSource";
import { PersonModel } from "./dataset/people";

export interface Context {
  prisma: PrismaClient;
  sources: {
    rest: {
      weather: WeatherAPI;
    };
    database: {
      restaurant: DataSource<RestaurantModel>;
      city: DataSource<CityModel>;
      manager: DataSource<ManagerModel>;
      cuisine: DataSource<CuisineModel>;
    };
    local: {
      person: DataSource<PersonModel>;
    }
  };
}

const server = new ApolloServer<Context>({
  typeDefs,
  resolvers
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
      prisma,
      sources: {
        rest: {
          weather: new WeatherAPI({ cache })
        },
        database: {
          restaurant: new PrismaDataSource<RestaurantModel>(DSType.Restaurant),
          city: new PrismaDataSource<CityModel>(DSType.City),
          manager: new PrismaDataSource<ManagerModel>(DSType.Manager),
          cuisine: new PrismaDataSource<CuisineModel>(DSType.Cuisine)
        },
        local: {
          person: new PersonDataSource(),
        }
      }
    };
  }
});

console.log(`🚀  Server ready at: ${url}`);
