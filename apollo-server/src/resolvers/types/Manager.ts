import { Manager, Restaurant } from "@prisma/client";

export default {
  restaurants: ({ id }: Manager, _: any, { prisma }): Promise<Restaurant[]> =>
    prisma.manager.findUnique({
      where: { id },
    }).restaurants(),
}