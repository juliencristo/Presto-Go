import { RestaurantResolvers } from "../../types";

const RestaurantResolver: RestaurantResolvers = {
  city: ({ cityId }, args, { sources }) => sources.database.city.getOne(cityId),
  manager: ({ managerId }, args, { sources }) =>
    sources.database.manager.getOne(managerId),
  cuisines: ({ id }, args, { sources }) =>
    sources.database.restaurant.getRelated(id, "cuisines")
};

export default RestaurantResolver;
