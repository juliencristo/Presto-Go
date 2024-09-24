import { City, Cuisine, Manager, Restaurant } from "@prisma/client";
import { Context } from "../..";

export default {
  city: ({ cityId }: Restaurant, _: any, { sources }: Context): Promise<City> =>
    sources.database.city.getOne(cityId),
  manager: (
    { managerId }: Restaurant,
    _: any,
    { sources }: Context,
  ): Promise<Manager> => sources.database.manager.getOne(managerId),
  cuisines: (
    { id }: Restaurant,
    _: any,
    { sources }: Context,
  ): Promise<Cuisine[]> =>
    sources.database.restaurant.getRelated(id, "cuisines"),
};
