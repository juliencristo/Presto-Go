import { Cuisine, Restaurant } from "@prisma/client";
import PrismaDataSource from "../../datasources/PrimaDataSource";
import DataSource from "../../datasources/DataSource.interface";
import { Context } from "../..";

export default {
  restaurants: (
    { id }: Cuisine,
    args,
    { sources }: Context,
  ): Promise<Restaurant[]> =>
    sources.database.cuisine.getRelated(id, "restaurants"),
};
