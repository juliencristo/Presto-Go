import { Manager, Restaurant } from "@prisma/client";
import { Context } from "../..";

export default {
  restaurants: (
    { id }: Manager,
    _: any,
    { sources }: Context,
  ): Promise<Restaurant[]> =>
    sources.database.manager.getRelated(id, "restaurants"),
};
