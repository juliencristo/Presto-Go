import { cacheControlFromInfo } from '@apollo/cache-control-types';

import { Person } from "../dataset/types";
import people from "../dataset/people";
import { City, Cuisine, Manager, Restaurant } from "@prisma/client";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, { id }: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_: any, { where }: any, { prisma }): Promise<Restaurant[]> =>
    prisma.restaurant.findMany({ where }),
  restaurant: (
    _: any,
    { id }: { id: number },
    { prisma },
  ): Promise<Restaurant> =>
    prisma.restaurant.findUnique({
      where: { id },
    }),
  managers: (_: any, { where }: any, { prisma }): Promise<Manager[]> =>
    prisma.manager.findMany({ where }),
  manager: (_: any, { id }: { id: number }, { prisma }, info): Promise<Manager> => {
    const cacheControl = cacheControlFromInfo(info);
    cacheControl.setCacheHint({ maxAge: 480 });
    return prisma.manager.findUnique({ where: { id } })
  },
  cities: (_: any, { where }: any, { prisma }): Promise<City[]> =>
    prisma.city.findMany({ where }),
  city: (_: any, { id }: { id: number }, { prisma }): Promise<City> =>
    prisma.city.findUnique({
      where: { id },
    }),
  cuisines: (_: any, __: any, { prisma }): Promise<Cuisine[]> =>
    prisma.cuisine.findMany(),
  cuisine: (_: any, { id }: { id: number }, { prisma }): Promise<Cuisine> =>
    prisma.cuisine.findUnique({ where: { id } }),
};
