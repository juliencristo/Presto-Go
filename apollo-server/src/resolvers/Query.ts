import { cacheControlFromInfo } from "@apollo/cache-control-types";

import { Person } from "../dataset/types";
import people from "../dataset/people";
import { City, Cuisine, Manager, Restaurant } from "@prisma/client";
import { Context } from "..";

export default {
  hello: (): string => "Hello world!",
  people: (parent, args, { sources }: Context): Promise<Person[]> =>
    sources.database.person.getMany(),
  person: (
    _: any,
    { id }: { id: number },
    { sources }: Context,
  ): Promise<Person> | undefined => sources.database.person.getOne(id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (
    _: any,
    { where }: any,
    { sources }: Context,
  ): Promise<Restaurant[]> => sources.database.restaurant.getMany(where),
  restaurant: (
    _: any,
    { id }: { id: number },
    { sources },
  ): Promise<Restaurant> => sources.database.restaurant.getOne(id),
  managers: (
    _: any,
    { where }: any,
    { sources }: Context,
  ): Promise<Manager[]> => sources.database.manager.getMany(where),
  manager: (
    _: any,
    { id }: { id: number },
    { sources }: Context,
    info,
  ): Promise<Manager> => {
    const cacheControl = cacheControlFromInfo(info);
    cacheControl.setCacheHint({ maxAge: 480 });
    return sources.database.manager.getOne(id);
  },
  cities: (_: any, { where }: any, { sources }: Context): Promise<City[]> =>
    sources.database.city.getMany(where),
  city: (_: any, { id }: { id: number }, { sources }: Context): Promise<City> =>
    sources.database.city.getOne(id),
  cuisines: (_: any, __: any, { sources }: Context): Promise<Cuisine[]> =>
    sources.database.cuisine.getMany(),
  cuisine: (
    _: any,
    { id }: { id: number },
    { sources }: Context,
  ): Promise<Cuisine> => sources.database.cuisine.getOne(id),
};
