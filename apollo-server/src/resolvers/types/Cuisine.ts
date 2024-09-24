import { Cuisine, Restaurant } from "@prisma/client";

export default {
  restaurants: ({id}: Cuisine, {prisma}): Promise<Restaurant[]> =>
    prisma.cuisine.findUnique({
      where: {id}
    }).restaurants()
};