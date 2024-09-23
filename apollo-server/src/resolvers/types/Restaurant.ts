import { City, Cuisine, Manager, Restaurant } from "@prisma/client";

export default {
  city: ({ cityId }: Restaurant, _: any, { prisma }): Promise<City> =>
    prisma.city.findUnique({
      where: {
        id: cityId,
      },
    }),
  manager: ({ managerId }: Restaurant, _: any, { prisma }): Promise<Manager> =>
    prisma.manager.findUnique({
      where: {
        id: managerId,
      },
    }),
  cuisines: ({ id }: Restaurant, _: any, { prisma }): Promise<Cuisine[]> =>
    prisma.restaurant
      .findUnique({
        where: { id },
      })
      .cuisines(),
};
