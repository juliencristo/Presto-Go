import { PrismaPromise } from "@prisma/client";

import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: (_:any, { where }: any, { prisma }): PrismaPromise<any> => prisma.restaurant.findMany({ where }),
  restaurant: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.restaurant.findUnique({
    where: {id}
  }),
  managers: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.manager.findMany(),
  cities: (_:any,  { where }: any, { prisma }): PrismaPromise<any>  => prisma.city.findMany({ where }),
  city: (_:any, {id}: { id: number }, { prisma }): PrismaPromise<any>  => prisma.city.findUnique({
    where: {id}
  }),
  cuisines: (_:any, __: any, { prisma }): PrismaPromise<any>  => prisma.cuisine.findMany(),
};