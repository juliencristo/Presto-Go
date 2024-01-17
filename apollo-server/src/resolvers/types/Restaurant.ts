import { PrismaPromise } from "@prisma/client";

export default {
  city: ({cityId}: { cityId: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.city.findUnique({
      where: {
        id: cityId
      }
    }),
  manager: ({managerId}: { managerId: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.manager.findUnique({
      where: {
        id: managerId
      }
    }),
  cuisines: ({id}: { id: number }, _: any, {prisma}): PrismaPromise<any> =>
    prisma.restaurant.findUnique({
      where: {id}
    }).cuisines()
};
