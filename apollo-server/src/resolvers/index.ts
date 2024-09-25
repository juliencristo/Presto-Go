import { Resolvers } from "../types";

import PersonResolver from "./types/Person.resolver";
import RestaurantResolver from "./types/Restaurant.resolver";
import CityResolver from "./types/City.resolver";
import ManagerResolver from "./types/Manager.resolver";
import CuisineResolver from "./types/Cuisine.resolver";

import Date from "./scalars/Date.scalar";

import Query from "./Query.resolver";
import Mutation from "./mutations";

const resolvers: Resolvers = {
  Query,
  Mutation,
  Person: PersonResolver,
  Restaurant: RestaurantResolver,
  City: CityResolver,
  Manager: ManagerResolver,
  Cuisine: CuisineResolver,
  Date
};

export default resolvers;
