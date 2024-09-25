import { ManagerResolvers } from "../../types";

const ManagerResolver: ManagerResolvers = {
  restaurants: ({ id }, args, { sources }) =>
    sources.database.manager.getRelated(id, "restaurants")
};

export default ManagerResolver;
