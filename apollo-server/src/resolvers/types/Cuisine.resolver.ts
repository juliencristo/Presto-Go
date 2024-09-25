import { CuisineResolvers } from "../../types";

const CuisineResolver: CuisineResolvers = {
  restaurants: ({ id }, args, { sources }) =>
    sources.database.cuisine.getRelated(id, "restaurants")
};

export default CuisineResolver;
