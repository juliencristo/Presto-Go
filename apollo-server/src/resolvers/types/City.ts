import { PrismaPromise } from "@prisma/client";

export default {
  restaurants: ({id}: { id: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.city.findUnique({
      where: {id}
    }).restaurants(),
  /* This is an alternative way to write the resolver:
    prisma.restaurants.findMany({
      where: {
        cityId: id
      }
    }),
   */
  coordinates: ({latitude, longitude}: { latitude: number, longitude: number }): {
    latitude: number;
    longitude: number
  } => ({latitude, longitude})
};
