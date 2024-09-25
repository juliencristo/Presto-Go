import { MutationResolvers } from "../../types";

const RestaurantMutation: MutationResolvers = {
  createRestaurant: (parent, { data }, { prisma }) => {
    // Extract the cuisinesIds from the data object, and set the rest of the data to the restaurant object
    const { cuisinesIds, ...restaurant } = data as any;
    if (cuisinesIds && cuisinesIds.length) {
      // Create the cuisines object with the connect key, and map the cuisinesIds to an array of objects with the id key
      restaurant.cuisines = {
        connect: cuisinesIds.map((id: number) => ({ id }))
      };
    }
    // Create the restaurant
    return prisma.restaurant.create({
      data: restaurant
    });
  },
  updateRestaurant: (parent, { data }, { prisma }) => {
    // Extract the cuisinesIds from the data object, and set the rest of the data to the restaurant object
    const { cuisinesIds, ...restaurant } = data as any;
    if (cuisinesIds && cuisinesIds.length) {
      // Create the cuisines object with the set key, and map the cuisinesIds to an array of objects with the id key
      restaurant.cuisines = { set: cuisinesIds.map((id: number) => ({ id })) };
    }

    // Update the restaurant
    return prisma.restaurant.update({
      where: { id: restaurant.id },
      data: restaurant
    });
  },
  deleteRestaurant: (parent, { id }, { prisma }) =>
    prisma.restaurant.delete({ where: { id } })
};

export default RestaurantMutation;
