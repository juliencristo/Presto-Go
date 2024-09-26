import { cacheControlFromInfo } from "@apollo/cache-control-types";
import { QueryResolvers } from "../types";

const Query: QueryResolvers = {
  hello: (): string => "Hello world!",
  people: (parent, args, { sources }) => sources.local.person.getMany(),
  person: (parent, { id }, { sources }) => sources.local.person.getOne(id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (parent, { where }, { sources }) =>
    sources.database.restaurant.getMany(where),
  restaurant: (parent, { id }, { sources }) =>
    sources.database.restaurant.getOne(id),
  managers: (parent, { where }, { sources }) =>
    sources.database.manager.getMany(where),
  manager: (parent, { id }, { sources }, info) => {
    const cacheControl = cacheControlFromInfo(info);
    cacheControl.setCacheHint({ maxAge: 480 });
    return sources.database.manager.getOne(id);
  },
  cities: (parent, { where }, { sources }, info) => {
    const cacheControl = cacheControlFromInfo(info);
    cacheControl.setCacheHint({ maxAge: 480 });
    return sources.database.city.getMany(where);
  },
  city: (parent, { id }, { sources }) => sources.database.city.getOne(id),
  cuisines: (parent, args, { sources }) => sources.database.cuisine.getMany(),
  cuisine: (parent, { id }, { sources }) => sources.database.cuisine.getOne(id)
};

export default Query;
